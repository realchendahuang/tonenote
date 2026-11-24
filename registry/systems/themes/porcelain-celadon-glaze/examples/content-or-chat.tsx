import { Droplets, Flame, MessageSquare, Send, Sparkles, Thermometer } from "lucide-react";
import * as React from "react";
import {
  PrcBadge,
  PrcButton,
  PrcCraquelureBackdrop,
  PrcIcon,
  PrcInput,
  PrcTabs,
  PrcToggle,
  PrcVitrineCard,
  type PrcCraquelureStyle,
  type PrcLocale,
} from "../primitives";

interface ConservationNote {
  id: string;
  curator: string;
  timestamp: string;
  tempTag: string;
  text: { zh: string; en: string };
}

const INITIAL_NOTES: ConservationNote[] = [
  {
    id: "cn-1",
    curator: "Lin Yao · 窑工档案组",
    timestamp: "10:18",
    tempTag: "1,245 °C",
    text: {
      zh: "汝窑天青样本在 1,245 °C 弱还原焰下冰裂开片最匀称，釉内气泡散射柔和无刺目反光。",
      en: "Ru-ware sky-blue test tile yielded balanced fish-scale craquelure at 1,245 °C mild reduction with serene jade scatter.",
    },
  },
  {
    id: "cn-2",
    curator: "M. Takahashi · Optical Lab",
    timestamp: "11:04",
    tempTag: "1,285 °C",
    text: {
      zh: "景德镇青花釉下钴蓝在暗室展柜 120 lux 顶光下保持高对比度，未出现釉面眩光遮字。",
      en: "Jingdezhen kiln-cobalt glaze retained crisp visual separation under 120 lux overhead vitrine beams with zero glare washout.",
    },
  },
];

export default function PorcelainCeladonGlazeContent({ locale = "zh" }: { locale?: PrcLocale }) {
  const isZh = locale === "zh";
  const [kilnTemp, setKilnTemp] = React.useState<number>(1265);
  const [crackleStyle, setCrackleStyle] = React.useState<PrcCraquelureStyle>("mixed");
  const [reductionGas, setReductionGas] = React.useState<boolean>(true);
  const [notes, setNotes] = React.useState<ConservationNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");

  const refractiveIndex = (1.505 + ((kilnTemp - 1180) / 140) * 0.042).toFixed(3);
  const glazePhase =
    kilnTemp < 1230
      ? isZh
        ? "低温半玉化（微开片）"
        : "Low-Fire Satin Matte"
      : kilnTemp < 1285
        ? isZh
          ? "宋代天青玉质（经典冰裂）"
          : "Song Celadon Jade (Classic Crackle)"
        : isZh
          ? "高岭全玻化（青花透亮）"
          : "High-Kaolin Vitrified (Cobalt Gloss)";

  const reductionSummary = reductionGas
    ? isZh
      ? "强还原焰 · Fe³⁺ → Fe²⁺ 呈现天青翠色"
      : "Reduction Flame · Fe³⁺ → Fe²⁺ Celadon Blue-Green"
    : isZh
      ? "氧化气氛 · 釉色偏暖米黄与金丝纹"
      : "Oxidation Draft · Warm Ivory & Jin-Si Ochre";

  const handlePostNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `cn-${prev.length + 1}`,
        curator: isZh ? "当前策展研习员" : "Curator Fellow",
        timestamp: "14:40",
        tempTag: `${kilnTemp.toLocaleString()} °C`,
        text: { zh: cleaned, en: cleaned },
      },
    ]);
    setDraft("");
  };

  return (
    <div className="prc-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9">
      <div className="mx-auto max-w-[1160px] space-y-6">
        <PrcVitrineCard active>
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="prc-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--prc-cobalt-text)] uppercase">
                OPTICAL GLAZE STUDY · CRAQUELURE & REDUCTION BENCH
              </div>
              <h1 className="prc-display mt-1 text-2xl font-bold text-[var(--prc-ink)] sm:text-3xl">
                {isZh ? "釉光折射与冰裂开片研习室" : "Glaze Refraction & Craquelure Study"}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <PrcBadge tone={reductionGas ? "celadon" : "ochre"}>
                {reductionGas
                  ? isZh
                    ? "还原气氛 Fe²⁺"
                    : "REDUCTION FE2+"
                  : isZh
                    ? "氧化气氛 Fe³⁺"
                    : "OXIDATION FE3+"}
              </PrcBadge>
              <PrcBadge tone="cobalt">{`nD ${refractiveIndex}`}</PrcBadge>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Interactive Glaze Optical Disc & Firing Temperature Control */}
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <div className="prc-tray relative overflow-hidden p-5">
                <PrcCraquelureBackdrop
                  variant={crackleStyle}
                  className="absolute inset-0 h-full w-full"
                />
                <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
                  {/* Live Glaze Cross-Section & Specular Refraction Medallion */}
                  <div className="flex shrink-0 justify-center">
                    <svg
                      viewBox="0 0 160 160"
                      fill="none"
                      className="h-[144px] w-[144px]"
                      role="img"
                      aria-label={glazePhase}
                    >
                      <circle
                        cx="80"
                        cy="80"
                        r="72"
                        fill="var(--prc-bg-card)"
                        stroke="var(--prc-border-strong)"
                        strokeWidth="1.25"
                      />
                      <circle
                        cx="80"
                        cy="80"
                        r="58"
                        fill={reductionGas ? "var(--prc-celadon-soft)" : "var(--prc-ochre-soft)"}
                        stroke={reductionGas ? "var(--prc-celadon)" : "var(--prc-ochre)"}
                        strokeWidth="1.35"
                      />
                      <circle
                        cx="80"
                        cy="80"
                        r="36"
                        fill="var(--prc-cobalt-soft)"
                        stroke="var(--prc-cobalt)"
                        strokeWidth="1.2"
                        strokeDasharray="3 3"
                      />
                      {/* Specular Glaze Rim */}
                      <path
                        d="M34 52 A56 56 0 0 1 106 28"
                        stroke="var(--prc-rim-specular)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      {/* Crackle Hairlines Inside Medallion */}
                      <path
                        d="M44 74 L68 84 L92 64 L118 76 M68 84 L74 114 M92 64 L104 106"
                        stroke={
                          crackleStyle === "gold"
                            ? "var(--prc-crackle-gold)"
                            : "var(--prc-crackle-line)"
                        }
                        strokeWidth="1.2"
                      />
                      <text
                        x="80"
                        y="77"
                        textAnchor="middle"
                        fill="var(--prc-ink)"
                        style={{
                          fontFamily: "var(--prc-font-mono)",
                          fontSize: "15px",
                          fontWeight: 700,
                        }}
                      >
                        {kilnTemp.toLocaleString()}°C
                      </text>
                      <text
                        x="80"
                        y="94"
                        textAnchor="middle"
                        fill="var(--prc-cobalt-text)"
                        style={{
                          fontFamily: "var(--prc-font-mono)",
                          fontSize: "10.5px",
                          fontWeight: 600,
                        }}
                      >
                        nD {refractiveIndex}
                      </text>
                    </svg>
                  </div>

                  {/* Live Optical Glaze Readout */}
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div className="prc-mono text-[11px] font-semibold text-[var(--prc-celadon-text)]">
                      {isZh ? "当前釉相演化" : "ACTIVE GLAZE PHASE"}
                    </div>
                    <h2 className="prc-display text-2xl font-bold text-[var(--prc-ink)]">
                      {glazePhase}
                    </h2>
                    <p className="text-xs leading-relaxed text-[var(--prc-ink-sub)]">
                      {reductionSummary}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <PrcBadge tone="neutral">
                        <PrcIcon icon={Droplets} size="xs" />
                        {isZh ? "釉厚 0.44 mm" : "0.44 mm GLAZE"}
                      </PrcBadge>
                      <PrcBadge tone="cobalt">
                        <PrcIcon icon={Flame} size="xs" />
                        {isZh ? "窑变稳定" : "THERMAL LOCK"}
                      </PrcBadge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Kiln Temperature Slider & Craquelure Mode Switch */}
              <div className="prc-plinth space-y-4 p-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="prc-kiln-temp-slider"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--prc-ink)]"
                    >
                      <PrcIcon
                        icon={Thermometer}
                        size="xs"
                        className="text-[var(--prc-cobalt-text)]"
                      />
                      {isZh
                        ? "窑炉烧成温度标尺（1,180 °C – 1,320 °C）"
                        : "Kiln Firing Temperature (1,180 °C – 1,320 °C)"}
                    </label>
                    <span className="prc-mono text-xs font-semibold text-[var(--prc-cobalt-text)]">
                      {kilnTemp.toLocaleString()} °C
                    </span>
                  </div>
                  <input
                    id="prc-kiln-temp-slider"
                    type="range"
                    min={1180}
                    max={1320}
                    step={5}
                    value={kilnTemp}
                    onChange={(e) => setKilnTemp(Number(e.target.value))}
                    className="w-full cursor-pointer accent-[var(--prc-cobalt-fill)]"
                  />
                  <div className="prc-mono flex justify-between text-[10.5px] text-[var(--prc-ink-muted)]">
                    <span>1,180 °C</span>
                    <span>1,250 °C (Ru-Yao)</span>
                    <span>1,320 °C (Kaolin)</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--prc-border-faint)] pt-3.5">
                  <span className="text-xs font-semibold text-[var(--prc-ink)]">
                    {isZh ? "开片裂纹形态" : "Craquelure Network"}
                  </span>
                  <PrcTabs
                    ariaLabel={isZh ? "选择开片裂纹形态" : "Select craquelure network mode"}
                    value={crackleStyle}
                    onChange={setCrackleStyle}
                    items={[
                      { id: "ice", label: isZh ? "天青冰裂" : "Ice Silver" },
                      { id: "gold", label: isZh ? "金丝铁线" : "Jin-Si Gold" },
                      { id: "mixed", label: isZh ? "双阶开片" : "Dual Crackle" },
                    ]}
                  />
                </div>

                <div className="border-t border-[var(--prc-border-faint)] pt-2">
                  <PrcToggle
                    checked={reductionGas}
                    onChange={setReductionGas}
                    label={
                      isZh
                        ? "启用还原焰气氛（青瓷呈色关键）"
                        : "Enable Reduction Atmosphere (Celadon Fe²⁺)"
                    }
                    description={
                      isZh
                        ? "关闭后切换为氧化焰，观察三价铁呈现的暖黄米釉与金丝开片效果。"
                        : "Toggle off to inspect oxidized Fe³⁺ ivory glaze warmth and golden-thread crackle."
                    }
                  />
                </div>
              </div>
            </div>

            {/* Right Curatorial Conservation Notes Stream */}
            <div className="min-w-0 lg:col-span-5">
              <div className="prc-plinth flex h-full flex-col justify-between gap-4 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--prc-ink)]">
                    <PrcIcon
                      icon={MessageSquare}
                      size="sm"
                      className="text-[var(--prc-cobalt-text)]"
                    />
                    {isZh ? "釉光研习与修复批注" : "Curatorial Study Notes"}
                  </span>
                  <PrcBadge tone="neutral">{`${notes.length}`}</PrcBadge>
                </div>

                <div className="space-y-3">
                  {notes.map((note) => (
                    <div key={note.id} className="prc-tray space-y-1.5 p-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--prc-ink)]">
                          {note.curator}
                        </span>
                        <span className="prc-mono text-[10.5px] text-[var(--prc-cobalt-text)]">
                          {note.tempTag} · {note.timestamp}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--prc-ink-sub)]">
                        {isZh ? note.text.zh : note.text.en}
                      </p>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handlePostNote}
                  className="space-y-2.5 border-t border-[var(--prc-border)] pt-3"
                >
                  <PrcInput
                    label={isZh ? "记录新的釉面研习观察" : "Append glaze observation"}
                    placeholder={
                      isZh
                        ? "记录当前窑温、开片走势或展柜照度..."
                        : "Note firing curve, crackle density, or vitrine lux..."
                    }
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                  <PrcButton type="submit" size="sm" variant="cobalt" className="w-full">
                    <PrcIcon icon={Send} size="xs" />
                    {isZh ? "写入器物档案流" : "Record to Archive Log"}
                  </PrcButton>
                </form>

                <div className="prc-mono flex items-center justify-between text-[11px] text-[var(--prc-ink-muted)]">
                  <span className="inline-flex items-center gap-1">
                    <PrcIcon icon={Sparkles} size="xs" className="text-[var(--prc-celadon-text)]" />
                    {isZh ? "无损光学记录模式" : "NON-INVASIVE LOGGING"}
                  </span>
                  <span>RYV-LAB</span>
                </div>
              </div>
            </div>
          </div>
        </PrcVitrineCard>
      </div>
    </div>
  );
}
