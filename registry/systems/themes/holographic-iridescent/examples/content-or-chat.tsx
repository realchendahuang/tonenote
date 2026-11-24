import {
  AudioWaveform,
  Disc3,
  MessageSquarePlus,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  HlgAngleSwitcher,
  HlgBadge,
  HlgButton,
  HlgDispersionBar,
  HlgFoilTiltCard,
  HlgIcon,
  HlgInput,
  HlgPrismCard,
  HlgSpectrumMeter,
  HlgTabs,
  HlgVinylDisc,
  hlgAngleClass,
  type HlgAngleId,
  type HlgBadgeTone,
  type HlgLocale,
  type HlgSpectrumBand,
} from "../primitives";

interface VinylSubstrate {
  id: string;
  label: { zh: string; en: string };
  lacquerCode: string;
  thicknessNm: number;
  incidenceDeg: number;
  refractiveIndex: number;
  angle: HlgAngleId;
  tone: HlgBadgeTone;
  note: { zh: string; en: string };
}

interface SessionNote {
  id: string;
  author: string;
  timestamp: string;
  tag: "EQ CUT" | "FOIL QA" | "SPATIAL";
  body: string;
}

const SUBSTRATES: VinylSubstrate[] = [
  {
    id: "obsidian-vinyl",
    label: { zh: "黑曜石 180g 黑胶", en: "Obsidian Vinyl" },
    lacquerCode: "LAC-180-OB",
    thicknessNm: 360,
    incidenceDeg: 45,
    refractiveIndex: 1.54,
    angle: "prism",
    tone: "prism",
    note: {
      zh: "高密度黑曜石母胶搭配冷棱镜青烫箔边，低噪底与高频瞬态表现平衡。",
      en: "High-density 180g obsidian compound paired with Prism Cyan rim foil for ultra-low surface noise.",
    },
  },
  {
    id: "opal-translucent",
    label: { zh: "蛋白石半透彩胶", en: "Opal Translucent" },
    lacquerCode: "LAC-180-OP",
    thicknessNm: 470,
    incidenceDeg: 35,
    refractiveIndex: 1.48,
    angle: "opal",
    tone: "opal",
    note: {
      zh: "半透明蛋白石玫胶体透出唱盘背光，中低频人声与模拟磁带质感温润饱满。",
      en: "Translucent Opal Rose pressing catches platter glow while accentuating warm analog midrange.",
    },
  },
  {
    id: "bismuth-picture",
    label: { zh: "铋晶全息图胶", en: "Bismuth Picture Disc" },
    lacquerCode: "LAC-DMM-BI",
    thicknessNm: 540,
    incidenceDeg: 58,
    refractiveIndex: 1.76,
    angle: "prism",
    tone: "iris",
    note: {
      zh: "铜盘直刻微光栅图面在大倾角下横跨青、紫、玫三色波段，视觉层次极为丰富。",
      en: "Direct Metal Mastering grating disc spans cyan, iris, and rose bands across steep viewing angles.",
    },
  },
  {
    id: "pearl-alabaster",
    label: { zh: "珠光雪花白限定", en: "Pearl Alabaster" },
    lacquerCode: "LAC-180-PL",
    thicknessNm: 320,
    incidenceDeg: 28,
    refractiveIndex: 1.58,
    angle: "opal",
    tone: "mint",
    note: {
      zh: "丝缎珠光雪花白胶片配冷银微箔内封，适配明亮起居室与画廊试听空间。",
      en: "Satin pearl alabaster disc paired with cool foil inner sleeve tuned for sunlit listening rooms.",
    },
  },
];

const MIX_PRESETS: Record<
  "reference" | "prism-air" | "late-vinyl",
  { sub: number; warmth: number; mid: number; air: number; spatialWidth: number }
> = {
  reference: { sub: 68, warmth: 72, mid: 74, air: 76, spatialWidth: 78 },
  "prism-air": { sub: 64, warmth: 70, mid: 78, air: 92, spatialWidth: 94 },
  "late-vinyl": { sub: 84, warmth: 88, mid: 66, air: 62, spatialWidth: 72 },
};

export default function HolographicIridescentContent({ locale = "zh" }: { locale?: HlgLocale }) {
  const isZh = locale === "zh";
  const [angle, setAngle] = React.useState<HlgAngleId>("prism");
  const [substrateId, setSubstrateId] = React.useState("obsidian-vinyl");
  const [incidenceDeg, setIncidenceDeg] = React.useState(45);
  const [playing, setPlaying] = React.useState(true);
  const [mixPreset, setMixPreset] = React.useState<"reference" | "prism-air" | "late-vinyl">(
    "prism-air"
  );
  const [sub, setSub] = React.useState(64);
  const [warmth, setWarmth] = React.useState(70);
  const [mid, setMid] = React.useState(78);
  const [air, setAir] = React.useState(92);
  const [spatialWidth, setSpatialWidth] = React.useState(94);
  const [activeBandId, setActiveBandId] = React.useState("air");

  const [noteTag, setNoteTag] = React.useState<SessionNote["tag"]>("EQ CUT");
  const [noteDraft, setNoteDraft] = React.useState("");
  const [notes, setNotes] = React.useState<SessionNote[]>([
    {
      id: "note-1",
      author: "M. Takahashi",
      timestamp: "21:14",
      tag: "EQ CUT",
      body: isZh
        ? "45 RPM 半速试刻：8.5 kHz 空气感提升 +1.8 dB，齿音控制平稳，进入正式母盘压制。"
        : "45 RPM half-speed test cut: +1.8 dB lift at 8.5 kHz air band keeps sibilance silky for lacquer master.",
    },
    {
      id: "note-2",
      author: "H. Lindner",
      timestamp: "21:29",
      tag: "FOIL QA",
      body: isZh
        ? "黑曜石封套 45° 入射角检视通过，棱镜青与虹彩紫过渡顺滑无溢光。"
        : "Obsidian sleeve checked at 45° incidence — cyan to iris foil roll-off is crisp with zero haze.",
    },
    {
      id: "note-3",
      author: "S. Kaneko",
      timestamp: "21:41",
      tag: "SPATIAL",
      body: isZh
        ? "双耳空间声场宽度定格 94%，副歌弦乐在耳际外延 22° 且单声道折叠相位无抵消。"
        : "Binaural field set to 94% width; chorus strings open cleanly while mono vinyl fold stays phase-coherent.",
    },
  ]);

  const substrate = SUBSTRATES.find((s) => s.id === substrateId) ?? SUBSTRATES[0];

  const handleSelectSubstrate = (next: VinylSubstrate) => {
    setSubstrateId(next.id);
    setIncidenceDeg(next.incidenceDeg);
    setAngle(next.angle);
  };

  const applyMixPreset = (presetId: "reference" | "prism-air" | "late-vinyl") => {
    const p = MIX_PRESETS[presetId];
    setMixPreset(presetId);
    setSub(p.sub);
    setWarmth(p.warmth);
    setMid(p.mid);
    setAir(p.air);
    setSpatialWidth(p.spatialWidth);
  };

  const handleReset = () => {
    handleSelectSubstrate(SUBSTRATES[0]);
    applyMixPreset("prism-air");
    setPlaying(true);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = noteDraft.trim();
    if (!cleaned) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const entry: SessionNote = {
      id: `note-${Date.now()}`,
      author: isZh ? "母带工程师" : "Mastering Engineer",
      timestamp: `${hh}:${mm}`,
      tag: noteTag,
      body: `${cleaned} (${substrate.lacquerCode} · θ=${incidenceDeg}° · W=${spatialWidth}%)`,
    };
    setNotes((prev) => [entry, ...prev]);
    setNoteDraft("");
  };

  const cosTheta = Math.cos((incidenceDeg * Math.PI) / 180);
  const rawOpticalPath =
    2 * substrate.refractiveIndex * substrate.thicknessNm * Math.max(0.35, cosTheta);
  const peakNm = Math.round(380 + (((rawOpticalPath % 320) + 320) % 320));

  const bands: HlgSpectrumBand[] = [
    { id: "sub", label: isZh ? "超低" : "SUB", hz: "45 Hz", value: sub },
    { id: "warmth", label: isZh ? "暖度" : "WARMTH", hz: "220 Hz", value: warmth },
    { id: "mid", label: isZh ? "中频" : "MID", hz: "1.2 kHz", value: mid },
    { id: "air", label: isZh ? "空气" : "AIR", hz: "8.5 kHz", value: air },
    { id: "stage", label: isZh ? "声场" : "WIDTH", hz: "360°", value: spatialWidth },
  ];

  const sliders = [
    {
      id: "sub",
      label: isZh ? "超低频 Sub (45 Hz)" : "Sub Bass (45 Hz)",
      value: sub,
      setter: setSub,
      accent: "accent-[var(--hlg-prism)]",
      valText: `${((sub - 50) * 0.12).toFixed(1)} dB`,
    },
    {
      id: "warmth",
      label: isZh ? "模拟暖度 Warmth (220 Hz)" : "Analog Warmth (220 Hz)",
      value: warmth,
      setter: setWarmth,
      accent: "accent-[var(--hlg-iris)]",
      valText: `${((warmth - 50) * 0.12).toFixed(1)} dB`,
    },
    {
      id: "mid",
      label: isZh ? "中频质感 Mid (1.2 kHz)" : "Mid Presence (1.2 kHz)",
      value: mid,
      setter: setMid,
      accent: "accent-[var(--hlg-opal)]",
      valText: `${((mid - 50) * 0.12).toFixed(1)} dB`,
    },
    {
      id: "air",
      label: isZh ? "高频空气感 Air (8.5 kHz)" : "Harmonic Air (8.5 kHz)",
      value: air,
      setter: setAir,
      accent: "accent-[var(--hlg-mint)]",
      valText: `${((air - 50) * 0.12).toFixed(1)} dB`,
    },
    {
      id: "stage",
      label: isZh ? "双耳声场宽度 Spatial Width" : "Spatial Field Width",
      value: spatialWidth,
      setter: setSpatialWidth,
      accent: "accent-[var(--hlg-angle)]",
      valText: `${spatialWidth}%`,
    },
  ];

  const tagTone = (tag: SessionNote["tag"]): HlgBadgeTone => {
    if (tag === "EQ CUT") return "prism";
    if (tag === "FOIL QA") return "opal";
    return "mint";
  };

  return (
    <div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Mastering Room Header */}
        <HlgPrismCard active shimmer>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="hlg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                PRISMA PRESS // SPATIAL MASTERING & SPECTRUM LAB
              </div>
              <h1 className="hlg-display mt-1 text-[22px] font-bold text-[var(--hlg-ink)] sm:text-[26px]">
                {isZh ? "声场光谱调音台与箔材标定室" : "Iridescent Spectrum Mixer & Mastering Room"}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <HlgButton
                variant={playing ? "outline" : "primary"}
                onClick={() => setPlaying((prev) => !prev)}
                className="px-3 py-1.5 text-[11.5px]"
              >
                <HlgIcon icon={playing ? Pause : Play} size="xs" />
                <span>
                  {playing ? (isZh ? "监听中" : "MONITORING") : isZh ? "恢复监听" : "RESUME"}
                </span>
              </HlgButton>
              <HlgAngleSwitcher angle={angle} onChange={setAngle} locale={locale} />
            </div>
          </div>
        </HlgPrismCard>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 7 cols: 5-Band Spectrum Mixer + Foil Substrate & Incidence Angle Scrubber */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <HlgPrismCard active shimmer className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HlgIcon icon={Sliders} size="sm" className="text-[var(--hlg-angle-text)]" />
                  <h2 className="hlg-display text-[17px] font-bold text-[var(--hlg-ink)]">
                    {isZh ? "五段空间谐波调音台" : "5-Band Spatial Spectrum Mixer"}
                  </h2>
                </div>
                <HlgTabs
                  value={mixPreset}
                  onChange={applyMixPreset}
                  items={[
                    { id: "reference", label: isZh ? "参考平直" : "FLAT" },
                    { id: "prism-air", label: isZh ? "棱镜通透" : "PRISM AIR" },
                    { id: "late-vinyl", label: isZh ? "深夜暖胶" : "WARM CUT" },
                  ]}
                />
              </div>

              <HlgSpectrumMeter
                bands={bands}
                spatialWidth={spatialWidth}
                playing={playing}
                locale={locale}
                activeBandId={activeBandId}
                onBandSelect={setActiveBandId}
              />

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {sliders.map((item) => (
                  <div
                    key={item.id}
                    className={`hlg-deck p-3 ${item.id === "stage" ? "sm:col-span-2" : ""}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={`hlg-eq-${item.id}`}
                        className="hlg-mono text-[10.5px] font-semibold text-[var(--hlg-ink-sub)] uppercase"
                      >
                        {item.label}
                      </label>
                      <span className="hlg-mono text-[11.5px] font-bold text-[var(--hlg-angle-text)]">
                        {item.valText}
                      </span>
                    </div>
                    <input
                      id={`hlg-eq-${item.id}`}
                      type="range"
                      min="15"
                      max="100"
                      step="1"
                      value={item.value}
                      onChange={(e) => {
                        item.setter(Number(e.target.value));
                        setActiveBandId(item.id);
                      }}
                      className={`mt-2 w-full ${item.accent}`}
                    />
                  </div>
                ))}
              </div>
            </HlgPrismCard>

            {/* Foil Substrate & Lacquer Selector + Incidence Angle Scrubber */}
            <HlgPrismCard className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HlgIcon icon={Sparkles} size="sm" className="text-[var(--hlg-angle-text)]" />
                  <h2 className="hlg-display text-[17px] font-bold text-[var(--hlg-ink)]">
                    {isZh ? "胶片基底与入射角标定" : "Vinyl Substrate & Foil Incidence"}
                  </h2>
                </div>
                <HlgBadge tone={substrate.tone}>{substrate.lacquerCode}</HlgBadge>
              </div>

              <div className="flex flex-wrap gap-2">
                {SUBSTRATES.map((subItem) => (
                  <HlgButton
                    key={subItem.id}
                    variant={subItem.id === substrateId ? "primary" : "outline"}
                    onClick={() => handleSelectSubstrate(subItem)}
                  >
                    {subItem.label[isZh ? "zh" : "en"]}
                  </HlgButton>
                ))}
              </div>

              <p className="text-[13px] leading-[1.6] text-[var(--hlg-ink-sub)]">
                {substrate.note[isZh ? "zh" : "en"]}
              </p>

              <div className="hlg-deck p-3">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="hlg-angle-scrubber"
                    className="hlg-mono text-[11px] font-semibold text-[var(--hlg-ink-sub)] uppercase"
                  >
                    {isZh ? "箔面观测入射角 (15°–75°)" : "FOIL INCIDENCE SCRUBBER (15°–75°)"}
                  </label>
                  <span className="hlg-mono text-[12px] font-bold text-[var(--hlg-iris-text)]">
                    θ = {incidenceDeg}° · λ = {peakNm} nm
                  </span>
                </div>
                <input
                  id="hlg-angle-scrubber"
                  type="range"
                  min="15"
                  max="75"
                  step="1"
                  value={incidenceDeg}
                  onChange={(e) => setIncidenceDeg(Number(e.target.value))}
                  className="mt-2 w-full accent-[var(--hlg-iris)]"
                />
              </div>

              <HlgDispersionBar
                peakNm={peakNm}
                filmThicknessNm={substrate.thicknessNm}
                incidenceDeg={incidenceDeg}
                locale={locale}
              />

              <div className="flex flex-wrap items-center gap-2">
                <HlgButton variant="outline" onClick={handleReset}>
                  <HlgIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "复位母带与基底" : "Reset Room Defaults"}</span>
                </HlgButton>
              </div>
            </HlgPrismCard>
          </div>

          {/* Right 5 cols: Live Foil Sleeve Preview + Mastering Session Notes Composer */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <HlgFoilTiltCard
              angleDeg={incidenceDeg * 2}
              onAngleChange={(deg) =>
                setIncidenceDeg(Math.max(15, Math.min(75, Math.round(deg / 2))))
              }
              shimmer
              className="space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HlgIcon icon={Disc3} size="xs" className="text-[var(--hlg-angle-text)]" />
                  <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
                    {isZh ? "实时箔封与压盘预览" : "LIVE FOIL & PRESS PREVIEW"}
                  </span>
                </div>
                <HlgBadge tone={substrate.tone}>{peakNm} NM</HlgBadge>
              </div>

              <div className="hlg-chamber flex flex-col items-center gap-3 p-4 text-center">
                <HlgVinylDisc
                  spinning={playing}
                  foilAngleDeg={incidenceDeg * 2}
                  catalogCode={substrate.lacquerCode}
                  rpm="45 RPM"
                  className="h-36 w-36"
                />
                <div>
                  <div className="hlg-display text-[17px] font-bold text-[var(--hlg-ink)]">
                    {substrate.label[isZh ? "zh" : "en"]}
                  </div>
                  <div className="hlg-mono mt-0.5 text-[11px] text-[var(--hlg-ink-muted)]">
                    θ={incidenceDeg}° · n={substrate.refractiveIndex.toFixed(2)} ·{" "}
                    {isZh ? `声场 ${spatialWidth}%` : `WIDTH ${spatialWidth}%`}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="hlg-deck p-2">
                  <div className="hlg-mono text-[9.5px] text-[var(--hlg-ink-muted)]">SUB</div>
                  <div className="hlg-mono text-[13px] font-bold text-[var(--hlg-prism-text)]">
                    {sub}%
                  </div>
                </div>
                <div className="hlg-deck p-2">
                  <div className="hlg-mono text-[9.5px] text-[var(--hlg-ink-muted)]">AIR</div>
                  <div className="hlg-mono text-[13px] font-bold text-[var(--hlg-mint-text)]">
                    {air}%
                  </div>
                </div>
                <div className="hlg-deck p-2">
                  <div className="hlg-mono text-[9.5px] text-[var(--hlg-ink-muted)]">FIELD</div>
                  <div className="hlg-mono text-[13px] font-bold text-[var(--hlg-opal-text)]">
                    {spatialWidth}%
                  </div>
                </div>
              </div>
            </HlgFoilTiltCard>

            {/* Mastering Session Notes Feed + Composer */}
            <HlgPrismCard className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HlgIcon
                    icon={AudioWaveform}
                    size="sm"
                    className="text-[var(--hlg-angle-text)]"
                  />
                  <h2 className="hlg-display text-[16px] font-bold text-[var(--hlg-ink)]">
                    {isZh ? "母带调校日志" : "Mastering Session Notes"}
                  </h2>
                </div>
                <span className="hlg-mono text-[10.5px] text-[var(--hlg-ink-muted)]">
                  {notes.length} {isZh ? "条记录" : "entries"}
                </span>
              </div>

              <form onSubmit={handleAddNote} className="space-y-2.5">
                <div className="flex flex-wrap gap-1.5">
                  {(["EQ CUT", "FOIL QA", "SPATIAL"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setNoteTag(t)}
                      className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-pill)] border px-2.5 py-0.5 text-[10px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
                        noteTag === t
                          ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-fill)] text-[var(--hlg-on-angle)]"
                          : "border-[var(--hlg-border)] bg-[var(--hlg-bg-surface)] text-[var(--hlg-ink-sub)]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="flex items-end gap-2">
                  <div className="min-w-0 flex-1">
                    <HlgInput
                      id="hlg-session-note"
                      label={isZh ? "新增调音笔记" : "ADD MASTERING NOTE"}
                      placeholder={
                        isZh
                          ? "记录 EQ 调整或箔材测试结论..."
                          : "Log EQ move, lacquer check, or foil angle..."
                      }
                      value={noteDraft}
                      onChange={(e) => setNoteDraft(e.target.value)}
                    />
                  </div>
                  <HlgButton type="submit" variant="primary" className="shrink-0">
                    <HlgIcon icon={Send} size="xs" />
                    <span>{isZh ? "写入" : "Post"}</span>
                  </HlgButton>
                </div>
              </form>

              <div className="max-h-[260px] space-y-2 overflow-y-auto pr-0.5">
                {notes.map((entry) => (
                  <div key={entry.id} className="hlg-deck space-y-1.5 p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <HlgIcon
                          icon={MessageSquarePlus}
                          size="xs"
                          className="text-[var(--hlg-angle-text)]"
                        />
                        <span className="hlg-mono text-[11px] font-bold text-[var(--hlg-ink)]">
                          {entry.author}
                        </span>
                        <span className="hlg-mono text-[10px] text-[var(--hlg-ink-muted)]">
                          {entry.timestamp}
                        </span>
                      </div>
                      <HlgBadge tone={tagTone(entry.tag)}>{entry.tag}</HlgBadge>
                    </div>
                    <p className="text-[12.5px] leading-[1.55] text-[var(--hlg-ink-sub)]">
                      {entry.body}
                    </p>
                  </div>
                ))}
              </div>
            </HlgPrismCard>
          </div>
        </div>
      </div>
    </div>
  );
}
