import { Bookmark, FastForward, Feather, Pause, Play, Rewind, Volume2 } from "lucide-react";
import * as React from "react";
import {
  SkmBinderRings,
  SkmButton,
  SkmChromeToggle,
  SkmCraftMark,
  SkmFaderSlider,
  SkmGlassWell,
  SkmIcon,
  SkmJewelLed,
  SkmRotaryKnob,
  SkmScrewHead,
  SkmWaxStamp,
  type SkmLocale,
} from "../primitives";

interface JournalEntry {
  id: string;
  ribbonLabelZh: string;
  ribbonLabelEn: string;
  ribbonBg: string;
  folioCode: string;
  dateZh: string;
  dateEn: string;
  titleEn: string;
  titleZh: string;
  bodyZh: string[];
  bodyEn: string[];
  markers: { sec: number; labelZh: string; labelEn: string }[];
  durationSec: number;
}

const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: "acoustic",
    ribbonLabelZh: "绯红 · 声学志",
    ribbonLabelEn: "Crimson · Acoustics",
    ribbonBg: "linear-gradient(180deg, #b62d26 0%, #861b15 100%)",
    folioCode: "LOG NO. 14",
    dateZh: "十一月廿二日 · 晴 · 工坊北窗",
    dateEn: "Nov 22 · Daylight Bench · North Window",
    titleEn: "Notes on Brass Resonance & Warm Paper Grain",
    titleZh: "黄铜共鸣与温润棉纸肌理观察录",
    bodyZh: [
      "清晨七点半打开木质百叶窗，斜射日光刚好掠过拉丝不锈钢音台的倒角。相比没有纹理的金属平板，带有浅刻凹印与微光倒角的铭牌在强光下反而更易辨认，人眼天然懂得从边缘折光读出层级。",
      "下午我们测试了开盘磁带的 7.5 IPS 走带速度：当黄铜旋钮转动至 65% 增益位时，嵌入式玻璃表盘内的琥珀灯丝轻轻跃动，整个桌面如同会呼吸的精密声学仪器。",
    ],
    bodyEn: [
      "At 7:30 AM, angled daylight catches the chamfered top bevel of our brushed-steel audio deck. Unlike mirror-smooth plates that wash out under sun glare, directional brushed grain and stamped lettering stay crisp all morning.",
      "This afternoon we calibrated 7.5 IPS reel playback: dialing the knurled brass gain knob to 65% warms the amber filament inside the recessed counter well, turning every reading into a tactile bench instrument.",
    ],
    markers: [
      { sec: 28, labelZh: "旋钮棘轮原声测试", labelEn: "Brass detent acoustic take" },
      { sec: 84, labelZh: "磁带饱和谐波对比", labelEn: "Tape harmonic warmth pass" },
      { sec: 152, labelZh: "棉纸翻页环境拾音", labelEn: "Cotton folio foley cue" },
    ],
    durationSec: 220,
  },
  {
    id: "leather",
    ribbonLabelZh: "松绿 · 鞍革志",
    ribbonLabelEn: "Forest · Leathercraft",
    ribbonBg: "linear-gradient(180deg, #1f7245 0%, #124c2c 100%)",
    folioCode: "LOG NO. 15",
    dateZh: "十一月廿三日 · 微雨 · 缝制台",
    dateEn: "Nov 23 · Rainy Bench · Stitching Horse",
    titleEn: "Double-Needle Saddle Stitch & Edge Burnishing",
    titleZh: "双针马鞍缝线与栗棕革面打磨笔记",
    bodyZh: [
      "一张上等的植鞣头层马鞍革，在工坊匠人手中需要三道工序才能养出温润包浆：牛脚油轻拭表层光泽、保留天然细密毛孔，再以双针腊线在沟槽里拉出紧实均匀的米白马鞍针脚。",
      "入夜点亮暖钨丝台灯时，上了蜂蜡的浓缩咖啡色鞍革会泛出柔润的琥珀折光，米白麻线与压印烫金编号依然清晰可辨，方便深夜快速检视每一卷母带手记。",
    ],
    bodyEn: [
      "Fine vegetable-tanned saddle hide earns its patina through three deliberate stages on the stitching horse: a light coat of neatsfoot oil for luster, untouched natural pebble grain, and waxed linen thread pulled tight into a grooved channel.",
      "Under a warm tungsten desk lamp at night, beeswax-burnished espresso hide catches a soft amber rim while the cream stitches and gold-foil folio stamps remain legible at a glance.",
    ],
    markers: [
      { sec: 19, labelZh: "针脚间距 4mm 校样", labelEn: "4mm stitch pitch check" },
      { sec: 96, labelZh: "蜂蜡封边打磨记录", labelEn: "Beeswax edge burnish log" },
      { sec: 168, labelZh: "夜间钨丝灯油革测光", labelEn: "Tungsten lamp espresso sheen" },
    ],
    durationSec: 205,
  },
  {
    id: "optics",
    ribbonLabelZh: "钴蓝 · 光学志",
    ribbonLabelEn: "Cobalt · Glass Optics",
    ribbonBg: "linear-gradient(180deg, #275fa8 0%, #173d70 100%)",
    folioCode: "LOG NO. 16",
    dateZh: "十一月廿四日 · 暮色 · 光学暗房",
    dateEn: "Nov 24 · Dusk · Instrument Darkroom",
    titleEn: "Recessed Smoked Glass & Jewel LED Specularity",
    titleZh: "嵌入式烟熏玻璃槽与宝石指示灯光学",
    bodyZh: [
      "将仪表读数沉入烟熏黑曜玻璃槽内后，深陷表框与底部微细金属接缝反光，会让操作者的视线瞬间聚焦于指针偏转与发光读数本身。",
      "光学打磨贵在克制：让表窗顶部的弧面反光止步于上半区，既能传达厚实矿石玻璃的存在感，又绝不会遮挡下半部关键的走带时间码与峰值刻度。",
    ],
    bodyEn: [
      "Recessing dark smoked mineral glass deep inside a machined stainless bezel immediately draws the eye straight to amber and emerald instrument telemetry without stray glare.",
      "Optical restraint defines fine meters: confining the curved specular reflection to the upper half of the crystal signals real glass thickness without washing out tabular timecodes below.",
    ],
    markers: [
      { sec: 34, labelZh: "弧面表窗折光测试", labelEn: "Curved crystal glare check" },
      { sec: 110, labelZh: "宝石灯丝呼吸频率", labelEn: "Jewel filament pulse timing" },
      { sec: 175, labelZh: "走带时间码稳定性", labelEn: "Tape timecode stability" },
    ],
    durationSec: 210,
  },
];

function formatClock(sec: number) {
  const safe = Math.max(0, Math.floor(sec));
  const m = String(Math.floor(safe / 60)).padStart(2, "0");
  const s = String(safe % 60).padStart(2, "0");
  return `${m}:${s}`;
}

export default function SkeuomorphismContentExample({ locale = "zh" }: { locale?: SkmLocale }) {
  const isZh = locale === "zh";

  const [entryIdx, setEntryIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [elapsed, setElapsed] = React.useState(84);
  const [volume, setVolume] = React.useState(70);
  const [dolbyNr, setDolbyNr] = React.useState(true);
  const [sealedMap, setSealedMap] = React.useState<Record<string, boolean>>({
    acoustic: true,
    leather: false,
    optics: false,
  });

  const entry = JOURNAL_ENTRIES[entryIdx] ?? JOURNAL_ENTRIES[0];

  React.useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((prev) => (prev + 1 >= entry.durationSec ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [playing, entry.durationSec]);

  const switchEntry = (idx: number) => {
    setEntryIdx(idx);
    setElapsed(JOURNAL_ENTRIES[idx]?.markers[0]?.sec ?? 18);
  };

  return (
    <div className="skm-desk min-h-screen w-full min-w-0 overflow-x-hidden px-3 py-5 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Outer Leather-Bound Folio Frame */}
        <div className="skm-leather rounded-[18px] p-2.5 sm:p-3.5">
          <div className="skm-leather-stitch rounded-[14px] p-3.5 sm:p-6">
            {/* Folio Top Header + Interactive Silk Bookmark Ribbon Switcher */}
            <div className="mb-5 flex flex-col gap-4 border-b border-[rgba(245,224,190,0.22)] pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-center gap-3">
                <SkmCraftMark className="h-7 w-7 shrink-0 text-[var(--skm-brass-hi)]" />
                <div className="min-w-0">
                  <div
                    style={{ fontFamily: "var(--skm-font-display)" }}
                    className="skm-leather-deboss truncate text-base font-extrabold sm:text-lg"
                  >
                    {isZh ? "鞍革手账与开盘语音备忘录" : "Leather-Bound Field Journal & Reel Memo"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--skm-font-mono)" }}
                    className="truncate text-[10px] tracking-[0.14em] text-[var(--skm-leather-ink-muted)] uppercase"
                  >
                    {entry.folioCode} ·{" "}
                    {isZh ? "点击丝带书签翻阅卷册" : "SELECT SILK RIBBON TO TURN PAGE"}
                  </div>
                </div>
              </div>

              {/* Tactile Silk Bookmark Ribbon Tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {JOURNAL_ENTRIES.map((item, idx) => {
                  const active = idx === entryIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => switchEntry(idx)}
                      style={{
                        background: item.ribbonBg,
                        boxShadow: active
                          ? "0 4px 10px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.35)"
                          : "0 2px 5px rgba(0,0,0,0.35)",
                      }}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-t-[4px] rounded-b-[9px] border border-black/40 px-3 py-1.5 text-[11px] font-bold text-[var(--skm-ribbon-ink)] transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--skm-amber)] ${
                        active
                          ? "translate-y-0.5 ring-2 ring-[var(--skm-brass-hi)]"
                          : "opacity-80 hover:opacity-100"
                      }`}
                    >
                      <Bookmark size={12} strokeWidth={2.1} />
                      <span>{isZh ? item.ribbonLabelZh : item.ribbonLabelEn}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Split Content: Ruled Ivory Paper Reader + Brushed-Steel Reel-to-Reel Player */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* LEFT: Warm Ruled Paper Journal Reader with Multi-Layer Page Stack */}
              <article className="relative min-w-0 pt-2 lg:col-span-7">
                <SkmBinderRings count={6} finish="brass" className="relative z-10 -mb-3" />
                <div className="skm-paper-ruled rounded-[12px] py-6 pr-5 pl-14 sm:pr-7 sm:pl-16">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--skm-paper-border)] pb-3">
                    <span
                      style={{ fontFamily: "var(--skm-font-mono)" }}
                      className="text-[10px] font-bold tracking-[0.12em] text-[var(--skm-paper-ink-muted)] uppercase"
                    >
                      {isZh ? entry.dateZh : entry.dateEn}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--skm-ruby-ink)]">
                      <Feather size={12} />
                      {entry.folioCode}
                    </span>
                  </div>

                  {/* Classic Georgia Latin Title + Crisp CJK Sans */}
                  <header className="mt-4 space-y-1">
                    <h1
                      style={{ fontFamily: "var(--skm-font-paper-title)" }}
                      className="text-xl leading-snug font-bold text-[var(--skm-paper-ink)] sm:text-2xl"
                    >
                      {isZh ? `${entry.titleZh}` : entry.titleEn}
                    </h1>
                    {isZh ? (
                      <div
                        style={{ fontFamily: "var(--skm-font-paper-title)" }}
                        className="text-xs italic text-[var(--skm-paper-ink-muted)]"
                      >
                        {entry.titleEn}
                      </div>
                    ) : null}
                  </header>

                  <div className="mt-4 space-y-4 text-[13px] leading-[32px] text-[var(--skm-paper-ink-secondary)] sm:text-sm">
                    {(isZh ? entry.bodyZh : entry.bodyEn).map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>

                  {/* Clickable Audio Margin Annotations */}
                  <div className="mt-5 space-y-2 border-t border-[var(--skm-paper-border)] pt-4">
                    <div
                      style={{ fontFamily: "var(--skm-font-mono)" }}
                      className="text-[10px] font-bold tracking-[0.12em] text-[var(--skm-paper-ink-muted)] uppercase"
                    >
                      {isZh
                        ? "纸边时间码批注（点击跳转开盘录音带）"
                        : "MARGIN TIMECODE CITATIONS (CLICK TO CUE REEL)"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {entry.markers.map((mk) => (
                        <button
                          key={mk.sec}
                          type="button"
                          onClick={() => {
                            setElapsed(mk.sec);
                            setPlaying(true);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border border-[var(--skm-paper-border)] bg-black/5 px-2.5 py-1 text-[11px] font-semibold text-[var(--skm-paper-ink)] transition-colors hover:border-[var(--skm-amber)] dark:bg-white/5"
                        >
                          <span
                            style={{ fontFamily: "var(--skm-font-mono)" }}
                            className="font-bold text-[var(--skm-ruby-ink)] tabular-nums"
                          >
                            [{formatClock(mk.sec)}]
                          </span>
                          <span>{isZh ? mk.labelZh : mk.labelEn}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Wax Approval Seal */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--skm-paper-border)] pt-4">
                    <span className="text-xs text-[var(--skm-paper-ink-muted)]">
                      {isZh ? "手账校验火漆签章" : "Folio Archival Approval Seal"}
                    </span>
                    <SkmWaxStamp
                      stamped={Boolean(sealedMap[entry.id])}
                      label={
                        sealedMap[entry.id]
                          ? isZh
                            ? "已封存归档"
                            : "ARCHIVED"
                          : isZh
                            ? "加盖红火漆"
                            : "STAMP FOLIO"
                      }
                      onClick={() =>
                        setSealedMap((prev) => ({ ...prev, [entry.id]: !prev[entry.id] }))
                      }
                    />
                  </div>
                </div>
              </article>

              {/* RIGHT: Brushed-Steel Tactile Voice-Memo Reel-to-Reel Player */}
              <aside className="min-w-0 lg:col-span-5">
                <div className="skm-steel flex h-full flex-col justify-between gap-4 rounded-[14px] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-2 border-b border-black/15 pb-2.5">
                    <div className="flex items-center gap-2">
                      <SkmScrewHead finish="steel" angle={38} />
                      <span
                        style={{ fontFamily: "var(--skm-font-mono)" }}
                        className="skm-letterpress text-[10px] font-bold tracking-[0.14em] uppercase"
                      >
                        REEL-MEMO DECK · 7.5 IPS
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <SkmJewelLed tone={playing ? "emerald" : "amber"} pulse={playing} size="sm" />
                      <SkmScrewHead finish="steel" angle={124} />
                    </div>
                  </div>

                  {/* Recessed Glossy Smoked Glass Twin-Reel Tape Window */}
                  <SkmGlassWell
                    title={isZh ? "双铝盘模拟磁带视窗" : "TWIN-REEL TAPE WINDOW"}
                    status={`${formatClock(elapsed)} / ${formatClock(entry.durationSec)}`}
                    tone={playing ? "emerald" : "amber"}
                    pulse={playing}
                  >
                    <div className="flex flex-col items-center gap-3 py-2">
                      <div className="flex w-full items-center justify-around gap-3">
                        {/* Left & Right Machined Aluminum Reels */}
                        {[0, 1].map((reelIdx) => (
                          <div
                            key={reelIdx}
                            className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-black/55 p-1.5"
                          >
                            <svg
                              viewBox="0 0 80 80"
                              className={`h-full w-full ${playing ? "skm-reel-spin" : ""}`}
                              aria-hidden="true"
                            >
                              <circle
                                cx="40"
                                cy="40"
                                r="36"
                                fill="#2d333b"
                                stroke="#c7cfd9"
                                strokeWidth="2.5"
                              />
                              <circle
                                cx="40"
                                cy="40"
                                r="24"
                                fill="#171a1f"
                                stroke="#85909d"
                                strokeWidth="1.2"
                              />
                              {[0, 120, 240].map((deg) => (
                                <path
                                  key={deg}
                                  d="M 40 12 L 47 26 L 33 26 Z"
                                  fill="#0b0d10"
                                  transform={`rotate(${deg} 40 40)`}
                                />
                              ))}
                              <circle
                                cx="40"
                                cy="40"
                                r="9"
                                fill="#d9ab51"
                                stroke="#3c2606"
                                strokeWidth="1.5"
                              />
                              <circle cx="40" cy="40" r="3" fill="#171a1f" />
                            </svg>
                          </div>
                        ))}
                      </div>

                      {/* Tape Tension Guide Line */}
                      <div className="h-[2px] w-4/5 rounded-full bg-gradient-to-r from-transparent via-[var(--skm-brass-mid)] to-transparent opacity-65" />

                      <div
                        style={{ fontFamily: "var(--skm-font-mono)" }}
                        className="flex w-full items-center justify-between text-[10px] text-[var(--skm-glass-ink-muted)] tabular-nums"
                      >
                        <span>
                          {playing
                            ? isZh
                              ? "磁带走带中"
                              : "TAPE RUNNING"
                            : isZh
                              ? "磁带已暂停"
                              : "PAUSED"}
                        </span>
                        <span className="text-[var(--skm-amber)]">
                          {dolbyNr ? "NR-B ACTIVE" : "DIRECT"} · VOL {volume}%
                        </span>
                      </div>
                    </div>
                  </SkmGlassWell>

                  {/* Scrub Fader */}
                  <SkmFaderSlider
                    label={isZh ? "磁带进度定位" : "Tape Position Scrub"}
                    value={elapsed}
                    min={0}
                    max={entry.durationSec}
                    onChange={setElapsed}
                    valueDisplay={formatClock(elapsed)}
                    tone="amber"
                  />

                  {/* Glossy Dark-Bevel Mechanical Transport Buttons */}
                  <div className="grid grid-cols-3 gap-2">
                    <SkmButton
                      variant="gloss"
                      size="sm"
                      onClick={() => setElapsed((e) => Math.max(0, e - 15))}
                      className="min-w-0"
                    >
                      <SkmIcon icon={Rewind} size="xs" depth="none" />
                      -15s
                    </SkmButton>
                    <SkmButton
                      variant="brass"
                      size="sm"
                      pressed={playing}
                      onClick={() => setPlaying((p) => !p)}
                      className="min-w-0"
                    >
                      <SkmIcon icon={playing ? Pause : Play} size="xs" depth="none" />
                      {playing ? (isZh ? "暂停" : "PAUSE") : isZh ? "播放" : "PLAY"}
                    </SkmButton>
                    <SkmButton
                      variant="gloss"
                      size="sm"
                      onClick={() => setElapsed((e) => Math.min(entry.durationSec, e + 15))}
                      className="min-w-0"
                    >
                      <SkmIcon icon={FastForward} size="xs" depth="none" />
                      +15s
                    </SkmButton>
                  </div>

                  {/* Knurled Brass Volume & Chrome NR Switch */}
                  <div className="skm-steel-inset grid grid-cols-1 gap-4 rounded-[11px] p-3.5 sm:grid-cols-2 sm:items-center">
                    <div className="min-w-0 flex justify-center">
                      <SkmRotaryKnob
                        label={isZh ? "回放音量" : "VOLUME"}
                        value={volume}
                        onChange={setVolume}
                        unit="%"
                        finish="brass"
                        size="sm"
                      />
                    </div>
                    <div className="min-w-0 space-y-3">
                      <SkmChromeToggle
                        checked={dolbyNr}
                        onChange={setDolbyNr}
                        label={isZh ? "磁带降噪" : "Tape NR"}
                        subLabel={isZh ? "柔和底噪滤除" : "Analog hiss filter"}
                        tone="emerald"
                      />
                      <div className="flex items-center gap-1.5 text-[11px] text-[var(--skm-steel-ink-muted)]">
                        <SkmIcon icon={Volume2} size="xs" depth="embossed" />
                        <span>
                          {isZh ? "点击左侧时间码可立即跳转" : "Click paper cues to seek"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
