import {
  Aperture,
  ArrowRight,
  Calendar,
  Camera,
  Check,
  Clock,
  Film,
  Focus,
  Layers,
  MapPin,
} from "lucide-react";
import * as React from "react";
import {
  FilmApertureMark,
  FilmBadge,
  FilmButton,
  FilmDateStamp,
  FilmExposureFrame,
  FilmIcon,
  FilmSafelightSwitch,
  FilmSprocketStrip,
  type FilmScenePlate,
  type FilmStockId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface HeroFrameSpec {
  id: string;
  frameNumber: string;
  scene: FilmScenePlate;
  stock: FilmStockId;
  dateStamp: string;
  exif: string;
  lens: string;
  title: { zh: string; en: string };
  location: { zh: string; en: string };
  caption: { zh: string; en: string };
}

const HERO_FRAMES: HeroFrameSpec[] = [
  {
    id: "f24",
    frameNumber: "24A",
    scene: "street-rain",
    stock: "silver-400",
    dateStamp: "'26 11 22",
    exif: "35mm · f/2.0 · 1/250s · ISO 400",
    lens: "35mm f/2 Planar",
    title: { zh: "雨夜十字路口与湿润反光", en: "Rain-Slick Intersection at Dusk" },
    location: { zh: "东京 · 神保町书店街", en: "Jinbocho · Wet Asphalt" },
    caption: {
      zh: "SILVER-400 迫冲 +1 档，D-76 1+1 恒温 20°C 显影 11 分 30 秒，暗部保留柔润颗粒质感。",
      en: "SILVER-400 pushed +1 EV in D-76 1+1 at 20°C for 11m 30s, holding deep shadow grain.",
    },
  },
  {
    id: "f25",
    frameNumber: "25A",
    scene: "night-diner",
    stock: "tungsten-800",
    dateStamp: "'26 11 22",
    exif: "50mm · f/1.4 · 1/60s · ISO 800",
    lens: "50mm f/1.4 Noct",
    title: { zh: "凌晨一点的钨丝灯餐车", en: "1:00 AM Tungsten Corner Diner" },
    location: { zh: "台北 · 延平北路夜摊", en: "Late-Shift Counter · 3200K" },
    caption: {
      zh: "TUNGSTEN-800 去炭层电影负片，暖光霓虹边缘泛出标志性琥珀红光晕，还原胶片夜景呼吸感。",
      en: "TUNGSTEN-800 remjet-free cine negative capturing amber-red halation around neon tubes.",
    },
  },
  {
    id: "f26",
    frameNumber: "26A",
    scene: "coastal-fog",
    stock: "amber-200",
    dateStamp: "'26 11 22",
    exif: "28mm · f/5.6 · 1/500s · ISO 200",
    lens: "28mm f/2.8 Wide",
    title: { zh: "晨雾防波堤与低对比海平面", en: "Morning Breakwater & Coastal Mist" },
    location: { zh: "青岛 · 栈桥东岸", en: "North Pier · Low Tide" },
    caption: {
      zh: "AMBER-200 日光彩色负片过曝半档，高光呈现奶油暖沙色调，适合大画幅手工放大。",
      en: "AMBER-200 daylight negative overexposed +0.5 EV for creamy highlights and fine grain.",
    },
  },
];

interface StockSpec {
  id: FilmStockId;
  code: string;
  iso: string;
  process: string;
  tone: { zh: string; en: string };
  desc: { zh: string; en: string };
  sampleScene: FilmScenePlate;
}

const FILM_STOCKS: StockSpec[] = [
  {
    id: "silver-400",
    code: "SILVER-400",
    iso: "ISO 400 / 27°",
    process: "B&W · D-76 / HC-110",
    tone: { zh: "经典银盐黑白", en: "Classic Silver B&W" },
    desc: {
      zh: "宽容度极佳的全色黑白负片，支持迫冲至 EI 1600，暗部扎实、高光细腻。",
      en: "High-latitude panchromatic monochrome emulsion ready to push cleanly to EI 1600.",
    },
    sampleScene: "subway-platform",
  },
  {
    id: "amber-200",
    code: "AMBER-200",
    iso: "ISO 200 / 24°",
    process: "C-41 COLOR NEG",
    tone: { zh: "暖调日光彩负", en: "Warm Daylight Negative" },
    desc: {
      zh: "温润琥珀肤色与低饱和青绿阴影，面向人像、建筑与午后街拍。",
      en: "Warm golden highlights and understated cyan shadows tailored for daylight editorial rolls.",
    },
    sampleScene: "botanical-shadow",
  },
  {
    id: "tungsten-800",
    code: "TUNGSTEN-800",
    iso: "ISO 800 / 30°",
    process: "ECN-2 / C-41",
    tone: { zh: "夜景电影光晕", en: "3200K Night Halation" },
    desc: {
      zh: "针对 3200K 人工光源校色，强高光处呈现迷人暖红晕影，夜拍首选。",
      en: "Balanced for 3200K artificial light with signature crimson-amber highlight halation.",
    },
    sampleScene: "rooftop-dusk",
  },
  {
    id: "chrome-100",
    code: "CHROME-100",
    iso: "ISO 100 / 21°",
    process: "E-6 SLIDE POS",
    tone: { zh: "灯箱正片反转", en: "Lightbox Slide Positive" },
    desc: {
      zh: "超细颗粒彩色反转正片，置于白色透视灯箱下配合 8× 放大镜直接观片。",
      en: "Ultra-fine-grain transparency built to glow directly on an archival white lightbox.",
    },
    sampleScene: "bridge-mist",
  },
];

const DARKROOM_SESSIONS = [
  {
    id: "bay-1",
    bay: "BAY 01 · 35MM",
    slot: "SAT 14:00–17:00",
    title: { zh: "黑白胶卷手工冲洗与接触印样课", en: "B&W Hand-Development & Contact Sheet Bench" },
    equip: {
      zh: "含 4×5 放大机、不锈钢显影罐与 D-76 药液",
      en: "Includes enlarger, steel tanks & fresh D-76",
    },
  },
  {
    id: "bay-2",
    bay: "BAY 04 · PRINT",
    slot: "SUN 18:30–21:30",
    title: { zh: "银盐相纸 8×10 暗房精放夜场", en: "8×10 Silver-Gelatin Fiber Printing Night" },
    equip: {
      zh: "配备 OC-1A 安全灯、变反差滤色片与恒温水洗槽",
      en: "OC-1A safelight, multigrade filters & archival washer",
    },
  },
];

export default function AnalogFilmLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [safelight, setSafelight] = React.useState(false);
  const [activeFrameId, setActiveFrameId] = React.useState<string>("f24");
  const [greaseIds, setGreaseIds] = React.useState<string[]>(["f24", "f25"]);
  const [bookedBays, setBookedBays] = React.useState<string[]>(["bay-1"]);

  const activeFrame = HERO_FRAMES.find((f) => f.id === activeFrameId) ?? HERO_FRAMES[0];

  const toggleGrease = (id: string) => {
    setGreaseIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleBay = (id: string) => {
    setBookedBays((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      className={`flm-root min-h-full w-full overflow-x-hidden ${safelight ? "flm-safelight" : ""}`}
    >
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* ================================================================
         * 1. Rangefinder Top Viewfinder Bar + Live Safelight Mode Switch
         * ================================================================ */}
        <header className="mb-12">
          <div
            style={{
              borderColor: "var(--flm-rule-strong)",
              backgroundColor: "var(--flm-bg-surface)",
              borderRadius: "var(--flm-radius-sharp)",
            }}
            className="mb-6 flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <FilmApertureMark className="h-7 w-7 shrink-0 text-[var(--flm-ink)]" />
              <div className="min-w-0">
                <div className="flm-display text-sm font-bold tracking-[0.06em] uppercase text-[var(--flm-ink)]">
                  SILVERLAB 35
                </div>
                <div className="flm-mono text-[10px] text-[var(--flm-ink-muted)]">
                  COMMUNITY DARKROOM &amp; 35MM FILM ARCHIVE
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <FilmBadge tone="strip">
                <FilmIcon icon={Clock} size="xs" />
                <span>20.0°C · D-76 FRESH</span>
              </FilmBadge>
              <FilmSafelightSwitch
                enabled={safelight}
                onToggle={() => setSafelight((s) => !s)}
                locale={locale}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <FilmBadge tone="amber">
                  <FilmIcon icon={Film} size="xs" />
                  <span>{isZh ? "ROLL #048 · 36 EXP" : "ROLL #048 · 36 EXP"}</span>
                </FilmBadge>
                <FilmDateStamp date={activeFrame.dateStamp} />
              </div>
              <h1 className="flm-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.05] font-bold text-[var(--flm-ink)]">
                {isZh
                  ? "把光线刻进银盐与 35mm 齿孔之间"
                  : "Hold Daylight Inside Silver Halide & 35mm Sprockets"}
              </h1>
            </div>
            <div className="min-w-0 lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed text-[var(--flm-ink-secondary)]">
                {isZh
                  ? "纯手工药浴冲洗、接触印样灯箱、红蜡笔选片与社区暗房放大工位——让每一卷底片完整经历从装卷到定影的触感。"
                  : "Hand-tank chemistry, backlit contact sheets, red grease-pencil edits, and community enlarger benches built for enduring 35mm craft."}
              </p>
            </div>
          </div>
        </header>

        {/* ================================================================
         * 2. Pure-CSS 35mm Sprocket Hero Filmstrip (Interactive Frame Picker)
         * ================================================================ */}
        <section className="mb-14">
          <FilmSprocketStrip
            stockLabel={`${activeFrame.stock.toUpperCase()} · ${activeFrame.exif}`}
            rebateCodes={["24A", "25A", "26A"]}
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
              {/* Hero Enlarged Exposure Plate */}
              <div className="min-w-0 lg:col-span-7">
                <FilmExposureFrame
                  scene={activeFrame.scene}
                  stock={activeFrame.stock}
                  frameNumber={activeFrame.frameNumber}
                  dateStamp={activeFrame.dateStamp}
                  greaseSelected={greaseIds.includes(activeFrame.id)}
                  focused
                  aspect="16/10"
                  onClick={() => toggleGrease(activeFrame.id)}
                />
              </div>

              {/* Hero Frame Metadata + 3-Frame Filmstrip Selector */}
              <div className="flex min-w-0 flex-col justify-between gap-4 py-1 text-[var(--flm-plate-ink)] lg:col-span-5">
                <div>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="flm-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--flm-plate-amber)]">
                      FRAME {activeFrame.frameNumber} · {activeFrame.lens}
                    </span>
                    <span className="flm-mono text-[10px] text-[var(--flm-plate-ink-secondary)]">
                      {isZh ? activeFrame.location.zh : activeFrame.location.en}
                    </span>
                  </div>
                  <h2 className="flm-display text-xl font-bold text-[var(--flm-plate-ink-strong)] sm:text-2xl">
                    {isZh ? activeFrame.title.zh : activeFrame.title.en}
                  </h2>
                  <p className="mt-2 text-xs leading-[1.75] text-[var(--flm-plate-ink-secondary)]">
                    {isZh ? activeFrame.caption.zh : activeFrame.caption.en}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <FilmButton
                      size="sm"
                      variant={greaseIds.includes(activeFrame.id) ? "grease" : "amber"}
                      onClick={() => toggleGrease(activeFrame.id)}
                    >
                      <FilmIcon icon={Focus} size="xs" />
                      <span>
                        {greaseIds.includes(activeFrame.id)
                          ? isZh
                            ? "已画红蜡笔圈"
                            : "Grease-Circled"
                          : isZh
                            ? "红蜡笔圈选此帧"
                            : "Mark Select Ring"}
                      </span>
                    </FilmButton>
                    <FilmButton
                      size="sm"
                      variant="plate"
                      onClick={() => {
                        const idx = HERO_FRAMES.findIndex((f) => f.id === activeFrame.id);
                        setActiveFrameId(HERO_FRAMES[(idx + 1) % HERO_FRAMES.length].id);
                      }}
                    >
                      <span>{isZh ? "过片至下一帧" : "Advance Frame"}</span>
                      <FilmIcon icon={ArrowRight} size="xs" />
                    </FilmButton>
                  </div>
                </div>

                {/* Mini 3-Frame Filmstrip Selector */}
                <div>
                  <div className="flm-mono mb-2 text-[10px] tracking-[0.12em] uppercase text-[var(--flm-plate-ink-muted)]">
                    {isZh ? "点击底片帧切换预览" : "SELECT FRAME ON STRIP"}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {HERO_FRAMES.map((frame) => {
                      const isCurrent = frame.id === activeFrame.id;
                      return (
                        <div key={frame.id} className="min-w-0">
                          <FilmExposureFrame
                            scene={frame.scene}
                            stock={frame.stock}
                            frameNumber={frame.frameNumber}
                            greaseSelected={greaseIds.includes(frame.id)}
                            focused={isCurrent}
                            onClick={() => setActiveFrameId(frame.id)}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </FilmSprocketStrip>
        </section>

        {/* ================================================================
         * 3. Film Stock Archive (4 Clean-Room Emulsion Specs)
         * ================================================================ */}
        <section className="mb-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="flm-mono text-[11px] tracking-[0.14em] uppercase text-[var(--flm-amber-text)]">
                {isZh
                  ? "EMULSION ARCHIVE · 经典胶卷型号档案"
                  : "EMULSION ARCHIVE · 35MM FILM STOCKS"}
              </span>
              <h2 className="flm-display mt-1 text-2xl font-bold text-[var(--flm-ink)] sm:text-3xl">
                {isZh ? "四种乳剂特性与冲洗工艺速查" : "Four Signature Emulsions & Chemistry Specs"}
              </h2>
            </div>
            <FilmBadge tone="muted">
              <FilmIcon icon={Layers} size="xs" />
              <span>36 EXP · DX CODED</span>
            </FilmBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FILM_STOCKS.map((stock) => (
              <article
                key={stock.id}
                style={{
                  borderColor: "var(--flm-rule-strong)",
                  backgroundColor: "var(--flm-bg-surface)",
                  borderRadius: "var(--flm-radius-sharp)",
                }}
                className="flex min-w-0 flex-col border p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="flm-mono text-xs font-bold text-[var(--flm-amber-text)]">
                    {stock.code}
                  </span>
                  <span className="flm-mono text-[10px] text-[var(--flm-ink-muted)]">
                    {stock.iso}
                  </span>
                </div>

                <FilmExposureFrame
                  scene={stock.sampleScene}
                  stock={stock.id}
                  dateStamp="'26 11"
                  className="mb-3"
                />

                <div className="mb-1 text-sm font-semibold text-[var(--flm-ink)]">
                  {isZh ? stock.tone.zh : stock.tone.en}
                </div>
                <p className="flex-1 text-xs leading-relaxed text-[var(--flm-ink-secondary)]">
                  {isZh ? stock.desc.zh : stock.desc.en}
                </p>
                <div
                  style={{ borderColor: "var(--flm-rule)" }}
                  className="flm-mono mt-3 border-t pt-2.5 text-[10px] text-[var(--flm-ink-muted)]"
                >
                  {stock.process}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================================================================
         * 4. Darkroom Enlarger Bench Booking Strip
         * ================================================================ */}
        <section
          style={{
            borderColor: "var(--flm-rule-strong)",
            backgroundColor: "var(--flm-bg-surface)",
            borderRadius: "var(--flm-radius-sharp)",
          }}
          className="border p-5 sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="flm-mono text-[11px] tracking-[0.14em] uppercase text-[var(--flm-amber-text)]">
                {isZh ? "DARKROOM BENCH · 暗房工位预约" : "DARKROOM BENCH · ENLARGER BAYS"}
              </span>
              <h2 className="flm-display mt-1 text-2xl font-bold text-[var(--flm-ink)]">
                {isZh ? "本周末手工冲洗与银盐放大工位" : "Weekend Hand-Tank & Enlarger Sessions"}
              </h2>
            </div>
            <span className="flm-mono inline-flex items-center gap-1.5 text-xs text-[var(--flm-ink-muted)]">
              <FilmIcon icon={MapPin} size="xs" />
              <span>{isZh ? "西翼地下暗房 · B1-08" : "WEST BASEMENT LAB · B1-08"}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {DARKROOM_SESSIONS.map((session) => {
              const booked = bookedBays.includes(session.id);
              return (
                <div
                  key={session.id}
                  style={{
                    borderColor: booked ? "var(--flm-amber)" : "var(--flm-rule)",
                    backgroundColor: "var(--flm-bg-elevated)",
                  }}
                  className="flex min-w-0 flex-col justify-between gap-4 rounded-[2px] border p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <FilmBadge tone="strip">
                        <FilmIcon icon={Aperture} size="xs" />
                        <span>{session.bay}</span>
                      </FilmBadge>
                      <span className="flm-mono inline-flex items-center gap-1.5 text-[11px] text-[var(--flm-amber-text)]">
                        <FilmIcon icon={Calendar} size="xs" />
                        <span>{session.slot}</span>
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-[var(--flm-ink)]">
                      {isZh ? session.title.zh : session.title.en}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--flm-ink-muted)]">
                      {isZh ? session.equip.zh : session.equip.en}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <FilmButton
                      size="sm"
                      variant={booked ? "grease" : "amber"}
                      onClick={() => toggleBay(session.id)}
                    >
                      <FilmIcon icon={booked ? Check : Camera} size="xs" />
                      <span>
                        {booked
                          ? isZh
                            ? "已锁定工位"
                            : "Bay Booked"
                          : isZh
                            ? "预约工位"
                            : "Book Bay"}
                      </span>
                    </FilmButton>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
