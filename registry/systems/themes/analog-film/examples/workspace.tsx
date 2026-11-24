import {
  Aperture,
  Check,
  Eye,
  Film,
  Focus,
  Grid2x2,
  Printer,
  SlidersHorizontal,
  X,
} from "lucide-react";
import * as React from "react";
import {
  FilmBadge,
  FilmButton,
  FilmDateStamp,
  FilmDialTabs,
  FilmExposureFrame,
  FilmIcon,
  FilmSafelightSwitch,
  FilmSprocketStrip,
  FilmToggle,
  type FilmScenePlate,
  type FilmStockId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type SheetFilter = "all" | "selected" | "bw" | "color";

interface ContactFrame {
  id: string;
  frameCode: string;
  scene: FilmScenePlate;
  stock: FilmStockId;
  dateStamp: string;
  focal: string;
  aperture: string;
  shutter: string;
  evShift: string;
  title: { zh: string; en: string };
  darkroomNote: { zh: string; en: string };
}

const ROLL_FRAMES: ContactFrame[] = [
  {
    id: "c21",
    frameCode: "21A",
    scene: "street-rain",
    stock: "silver-400",
    dateStamp: "'26 11 21",
    focal: "35mm",
    aperture: "f/2.0",
    shutter: "1/250s",
    evShift: "+1 EV",
    title: { zh: "雨后交叉口 · 反光斑马线", en: "Wet Crosswalk Reflections" },
    darkroomNote: {
      zh: "放大建议：2.5 号反差滤镜，前景路面加光 4 秒以压实黑色。",
      en: "Enlarger note: Grade 2.5 filter, burn foreground asphalt +4s for rich blacks.",
    },
  },
  {
    id: "c22",
    frameCode: "22A",
    scene: "subway-platform",
    stock: "silver-400",
    dateStamp: "'26 11 21",
    focal: "28mm",
    aperture: "f/2.8",
    shutter: "1/60s",
    evShift: "0 EV",
    title: { zh: "末班地铁站台 · 日光灯顶棚", en: "Last Train Platform Overhead" },
    darkroomNote: {
      zh: "顶灯高光略强，印制 8×10 时用遮挡棒轻减中央隧道口 3 秒。",
      en: "Dodge tunnel center -3s during 8×10 fiber exposure to hold subtle rail detail.",
    },
  },
  {
    id: "c23",
    frameCode: "23A",
    scene: "portrait-studio",
    stock: "silver-400",
    dateStamp: "'26 11 21",
    focal: "50mm",
    aperture: "f/1.4",
    shutter: "1/125s",
    evShift: "+0.5 EV",
    title: { zh: "窗边侧逆光肖像测试", en: "North-Window Portrait Study" },
    darkroomNote: {
      zh: "人物肤色灰阶过渡极佳，直接 2 号标准反差出片即可。",
      en: "Smooth midtone skin gradation; straight Grade 2 print requires zero dodging.",
    },
  },
  {
    id: "c24",
    frameCode: "24A",
    scene: "night-diner",
    stock: "tungsten-800",
    dateStamp: "'26 11 22",
    focal: "35mm",
    aperture: "f/2.0",
    shutter: "1/125s",
    evShift: "+1 EV",
    title: { zh: "午夜餐车橱窗与橙红光晕", en: "Midnight Diner Neon Halation" },
    darkroomNote: {
      zh: "高光霓虹呈现自然红晕，暗部青蓝色彩平衡准确。",
      en: "Clean crimson halation around sign tubes; balanced cyan shadows at 3200K.",
    },
  },
  {
    id: "c25",
    frameCode: "25A",
    scene: "rooftop-dusk",
    stock: "tungsten-800",
    dateStamp: "'26 11 22",
    focal: "50mm",
    aperture: "f/2.0",
    shutter: "1/250s",
    evShift: "0 EV",
    title: { zh: "蓝调时刻天台天线剪影", en: "Blue-Hour Rooftop Skyline" },
    darkroomNote: {
      zh: "天际线暖黄信号灯清晰锐利，建议纳入最终展览选片。",
      en: "Crisp rooftop tower beacon against deep cobalt dusk; top exhibition candidate.",
    },
  },
  {
    id: "c26",
    frameCode: "26A",
    scene: "coastal-fog",
    stock: "amber-200",
    dateStamp: "'26 11 22",
    focal: "28mm",
    aperture: "f/5.6",
    shutter: "1/500s",
    evShift: "+0.5 EV",
    title: { zh: "北堤晨雾与木桩倒影", en: "Breakwater Pilings in Sea Fog" },
    darkroomNote: {
      zh: "过曝半档带来通透奶油海雾，放大时微加青色校正 +2CC。",
      en: "+0.5 EV overexposure keeps sea mist luminous; print with +2CC cyan balance.",
    },
  },
  {
    id: "c27",
    frameCode: "27A",
    scene: "botanical-shadow",
    stock: "amber-200",
    dateStamp: "'26 11 22",
    focal: "50mm",
    aperture: "f/4.0",
    shutter: "1/250s",
    evShift: "0 EV",
    title: { zh: "温室斜阳与蕨类叶影", en: "Conservatory Fern Shadow" },
    darkroomNote: {
      zh: "叶脉暗影边缘干脆利落，适合暖调棉纸艺术微喷。",
      en: "Crisp shadow geometry across plaster wall; pairs well with warm cotton stock.",
    },
  },
  {
    id: "c28",
    frameCode: "28A",
    scene: "bridge-mist",
    stock: "chrome-100",
    dateStamp: "'26 11 22",
    focal: "35mm",
    aperture: "f/8.0",
    shutter: "1/500s",
    evShift: "0 EV",
    title: { zh: "吊桥钢索与江面晨霭", en: "Suspension Cables Over River Mist" },
    darkroomNote: {
      zh: "E-6 反转正片密度饱满，8× 放大镜下钢索纹路纤毫毕现。",
      en: "Dense E-6 transparency holding razor cable detail under an 8× loupe.",
    },
  },
];

export default function AnalogFilmWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [safelight, setSafelight] = React.useState(false);
  const [filter, setFilter] = React.useState<SheetFilter>("all");
  const [showDateStamp, setShowDateStamp] = React.useState(true);
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["c21", "c24", "c26"]);
  const [focusedId, setFocusedId] = React.useState<string>("c21");
  const [printSize, setPrintSize] = React.useState<"5x7" | "8x10" | "11x14">("8x10");
  const [orderSubmitted, setOrderSubmitted] = React.useState(false);

  const visibleFrames = ROLL_FRAMES.filter((f) => {
    if (filter === "selected") return selectedIds.includes(f.id);
    if (filter === "bw") return f.stock === "silver-400";
    if (filter === "color") return f.stock !== "silver-400";
    return true;
  });

  const stripOne = visibleFrames.slice(0, 4);
  const stripTwo = visibleFrames.slice(4, 8);

  const focusedFrame =
    ROLL_FRAMES.find((f) => f.id === focusedId) ?? visibleFrames[0] ?? ROLL_FRAMES[0];

  const isFocusedSelected = selectedIds.includes(focusedFrame.id);

  const toggleGreaseSelect = (id: string) => {
    setOrderSubmitted(false);
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      className={`flm-root min-h-full w-full overflow-x-hidden ${safelight ? "flm-safelight" : ""}`}
    >
      <div className="mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Contact Sheet Lightbox Control Strip */}
        <header className="mb-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <FilmBadge tone="amber">
                  <FilmIcon icon={Grid2x2} size="xs" />
                  <span>
                    {isZh ? "接触印样看片台 · ROLL #048" : "CONTACT SHEET LIGHTBOX · ROLL #048"}
                  </span>
                </FilmBadge>
                <FilmBadge tone="grease">
                  <FilmIcon icon={Focus} size="xs" />
                  <span>
                    {isZh
                      ? `红蜡笔圈选：${selectedIds.length} 帧`
                      : `GREASE SELECTS: ${selectedIds.length}`}
                  </span>
                </FilmBadge>
              </div>
              <h1 className="flm-display mt-2 text-2xl font-bold text-[var(--flm-ink)] sm:text-3xl">
                {isZh
                  ? "35mm 接触印样与 EXIF 放大镜检视台"
                  : "35mm Contact Sheet & EXIF Loupe Proofing Table"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2">
                <span className="flm-mono text-[10px] uppercase text-[var(--flm-ink-muted)]">
                  {isZh ? "石英日期戳" : "DATE STAMP"}
                </span>
                <FilmToggle
                  checked={showDateStamp}
                  onChange={setShowDateStamp}
                  ariaLabel={isZh ? "切换接触印样日期戳" : "Toggle contact sheet date-stamps"}
                />
              </div>
              <FilmSafelightSwitch
                enabled={safelight}
                onToggle={() => setSafelight((s) => !s)}
                locale={locale}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <FilmDialTabs
              value={filter}
              onChange={setFilter}
              options={[
                { value: "all", code: "08", label: isZh ? "整卷底片" : "All Frames" },
                {
                  value: "selected",
                  code: `0${selectedIds.length}`,
                  label: isZh ? "红蜡笔选片" : "Selects",
                },
                { value: "bw", code: "BW", label: "SILVER-400" },
                { value: "color", code: "C41", label: isZh ? "彩色负片/正片" : "Color Stocks" },
              ]}
            />
            <span className="flm-mono text-[11px] text-[var(--flm-ink-muted)]">
              {isZh
                ? "单击画幅检视 EXIF · 双击或按按钮画红蜡笔圈"
                : "CLICK TO INSPECT EXIF · TOGGLE GREASE RING IN LOUPE"}
            </span>
          </div>
        </header>

        {/* Main 12-Col Lightbox: Left Contact Strips (7) + Right Loupe & Enlarger Print Order (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Contact Sheet 35mm Strips */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            {visibleFrames.length === 0 ? (
              <div
                style={{
                  borderColor: "var(--flm-rule-strong)",
                  backgroundColor: "var(--flm-bg-surface)",
                }}
                className="rounded-[2px] border p-8 text-center"
              >
                <p className="text-sm font-medium text-[var(--flm-ink)]">
                  {isZh
                    ? "当前筛选条件下暂无已圈选画幅"
                    : "No frames match this contact-sheet filter"}
                </p>
                <div className="mt-4">
                  <FilmButton size="sm" variant="amber" onClick={() => setFilter("all")}>
                    <span>{isZh ? "显示整卷 8 帧" : "Show Full Roll"}</span>
                  </FilmButton>
                </div>
              </div>
            ) : (
              <>
                {stripOne.length > 0 ? (
                  <FilmSprocketStrip
                    stockLabel="STRIP A · 35MM PROOF SHEET · ISO 400 / 800"
                    rebateCodes={stripOne.map((f) => f.frameCode)}
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {stripOne.map((frame) => {
                        const marked = selectedIds.includes(frame.id);
                        const isFocused = focusedFrame.id === frame.id;
                        return (
                          <div key={frame.id} className="min-w-0">
                            <FilmExposureFrame
                              scene={frame.scene}
                              stock={frame.stock}
                              frameNumber={frame.frameCode}
                              dateStamp={showDateStamp ? frame.dateStamp : null}
                              greaseSelected={marked}
                              focused={isFocused}
                              onClick={() => setFocusedId(frame.id)}
                            />
                            <div className="mt-1.5 flex items-center justify-between gap-2 px-0.5 text-[10px]">
                              <span className="flm-mono text-[var(--flm-plate-ink-secondary)]">
                                {frame.focal} · {frame.aperture} · {frame.shutter}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleGreaseSelect(frame.id)}
                                style={{
                                  color: marked
                                    ? "var(--flm-plate-grease)"
                                    : "var(--flm-plate-ink-muted)",
                                }}
                                className="flm-mono cursor-pointer font-semibold uppercase hover:text-[var(--flm-plate-amber)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flm-amber)]"
                              >
                                {marked
                                  ? isZh
                                    ? "● 已圈选"
                                    : "● SELECT"
                                  : isZh
                                    ? "○ 圈选"
                                    : "○ MARK"}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </FilmSprocketStrip>
                ) : null}

                {stripTwo.length > 0 ? (
                  <FilmSprocketStrip
                    stockLabel="STRIP B · DAYLIGHT & SLIDE TRANSPARENCY"
                    rebateCodes={stripTwo.map((f) => f.frameCode)}
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {stripTwo.map((frame) => {
                        const marked = selectedIds.includes(frame.id);
                        const isFocused = focusedFrame.id === frame.id;
                        return (
                          <div key={frame.id} className="min-w-0">
                            <FilmExposureFrame
                              scene={frame.scene}
                              stock={frame.stock}
                              frameNumber={frame.frameCode}
                              dateStamp={showDateStamp ? frame.dateStamp : null}
                              greaseSelected={marked}
                              focused={isFocused}
                              onClick={() => setFocusedId(frame.id)}
                            />
                            <div className="mt-1.5 flex items-center justify-between gap-2 px-0.5 text-[10px]">
                              <span className="flm-mono text-[var(--flm-plate-ink-secondary)]">
                                {frame.focal} · {frame.aperture} · {frame.shutter}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleGreaseSelect(frame.id)}
                                style={{
                                  color: marked
                                    ? "var(--flm-plate-grease)"
                                    : "var(--flm-plate-ink-muted)",
                                }}
                                className="flm-mono cursor-pointer font-semibold uppercase hover:text-[var(--flm-plate-amber)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flm-amber)]"
                              >
                                {marked
                                  ? isZh
                                    ? "● 已圈选"
                                    : "● SELECT"
                                  : isZh
                                    ? "○ 圈选"
                                    : "○ MARK"}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </FilmSprocketStrip>
                ) : null}
              </>
            )}
          </div>

          {/* Right Loupe Inspector & Print Order Queue */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            {/* 8x Optical Loupe Inspector */}
            <div
              style={{
                borderColor: "var(--flm-amber)",
                backgroundColor: "var(--flm-bg-surface)",
                borderRadius: "var(--flm-radius-sharp)",
              }}
              className="border p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="flm-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--flm-amber-text)]">
                  <FilmIcon icon={Eye} size="xs" />
                  <span>{isZh ? "8× 放大镜检视" : "8× LOUPE INSPECTOR"}</span>
                </span>
                <FilmDateStamp date={focusedFrame.dateStamp} />
              </div>

              <FilmExposureFrame
                scene={focusedFrame.scene}
                stock={focusedFrame.stock}
                frameNumber={focusedFrame.frameCode}
                dateStamp={showDateStamp ? focusedFrame.dateStamp : null}
                greaseSelected={isFocusedSelected}
                focused
                aspect="16/10"
              />

              <div className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flm-display text-lg font-bold text-[var(--flm-ink)]">
                    {isZh ? focusedFrame.title.zh : focusedFrame.title.en}
                  </h2>
                  <FilmBadge tone="strip">{focusedFrame.stock.toUpperCase()}</FilmBadge>
                </div>

                {/* EXIF Exposure Matrix */}
                <div
                  style={{
                    borderColor: "var(--flm-rule)",
                    backgroundColor: "var(--flm-bg-elevated)",
                  }}
                  className="mt-3 grid grid-cols-2 gap-2.5 rounded-[2px] border p-3 sm:grid-cols-4"
                >
                  {[
                    { k: isZh ? "焦段" : "LENS", v: focusedFrame.focal },
                    { k: isZh ? "光圈" : "APERTURE", v: focusedFrame.aperture },
                    { k: isZh ? "快门" : "SHUTTER", v: focusedFrame.shutter },
                    { k: isZh ? "曝光补偿" : "COMP", v: focusedFrame.evShift },
                  ].map((cell) => (
                    <div key={cell.k} className="min-w-0">
                      <div className="flm-mono text-[9px] uppercase text-[var(--flm-ink-muted)]">
                        {cell.k}
                      </div>
                      <div className="flm-mono mt-0.5 text-xs font-semibold text-[var(--flm-ink)]">
                        {cell.v}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[var(--flm-ink-secondary)]">
                  {isZh ? focusedFrame.darkroomNote.zh : focusedFrame.darkroomNote.en}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <FilmButton
                    size="sm"
                    variant={isFocusedSelected ? "grease" : "amber"}
                    onClick={() => toggleGreaseSelect(focusedFrame.id)}
                  >
                    <FilmIcon icon={isFocusedSelected ? X : Focus} size="xs" />
                    <span>
                      {isFocusedSelected
                        ? isZh
                          ? "擦除红蜡笔圈"
                          : "Remove Select Ring"
                        : isZh
                          ? "画红蜡笔圈选"
                          : "Circle with Grease Pencil"}
                    </span>
                  </FilmButton>
                </div>
              </div>
            </div>

            {/* Darkroom Enlarger Print Order Sheet */}
            <div
              style={{
                borderColor: "var(--flm-rule-strong)",
                backgroundColor: "var(--flm-bg-elevated)",
                borderRadius: "var(--flm-radius-sharp)",
              }}
              className="border p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="flm-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--flm-ink)]">
                  <FilmIcon icon={Printer} size="xs" className="text-[var(--flm-amber-text)]" />
                  <span>{isZh ? "暗房放大印制单" : "ENLARGER PRINT SHEET"}</span>
                </span>
                <span className="flm-mono text-[11px] text-[var(--flm-grease-text)]">
                  {selectedIds.length} {isZh ? "帧待放" : "SELECTS"}
                </span>
              </div>

              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="flm-mono inline-flex items-center gap-1.5 text-[10px] uppercase text-[var(--flm-ink-muted)]">
                  <FilmIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "相纸尺幅：" : "PAPER:"}</span>
                </span>
                {(["5x7", "8x10", "11x14"] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => {
                      setPrintSize(sz);
                      setOrderSubmitted(false);
                    }}
                    style={{
                      borderColor: printSize === sz ? "var(--flm-amber)" : "var(--flm-rule)",
                      backgroundColor: printSize === sz ? "var(--flm-amber-soft)" : "transparent",
                      color: printSize === sz ? "var(--flm-amber-text)" : "var(--flm-ink-muted)",
                    }}
                    className="flm-mono cursor-pointer rounded-[2px] border px-2 py-0.5 text-[11px]"
                  >
                    {sz}&quot;
                  </button>
                ))}
              </div>

              {selectedIds.length === 0 ? (
                <p className="py-3 text-xs text-[var(--flm-ink-muted)]">
                  {isZh
                    ? "尚未用红蜡笔圈选任何底片，请从左侧印样中点选画幅。"
                    : "No grease-pencil selects queued. Circle frames on the contact sheet."}
                </p>
              ) : (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {selectedIds.map((sid) => {
                    const fr = ROLL_FRAMES.find((r) => r.id === sid);
                    if (!fr) return null;
                    return (
                      <button
                        key={sid}
                        type="button"
                        onClick={() => setFocusedId(fr.id)}
                        style={{
                          borderColor: "var(--flm-grease)",
                          backgroundColor: "var(--flm-grease-soft)",
                          color: "var(--flm-grease-text)",
                        }}
                        className="flm-mono inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border px-2 py-1 text-[11px] font-semibold"
                      >
                        <FilmIcon icon={Film} size="xs" />
                        <span>{fr.frameCode}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <FilmButton
                variant={orderSubmitted ? "solid" : "amber"}
                size="sm"
                className="w-full"
                disabled={selectedIds.length === 0}
                onClick={() => setOrderSubmitted(true)}
              >
                <FilmIcon icon={orderSubmitted ? Check : Aperture} size="xs" />
                <span>
                  {orderSubmitted
                    ? isZh
                      ? `已提交 ${selectedIds.length} 张 ${printSize}" 银盐放大单`
                      : `Queued ${selectedIds.length} Prints (${printSize}")`
                    : isZh
                      ? `发送 ${selectedIds.length} 帧至放大工位 (${printSize}")`
                      : `Send ${selectedIds.length} Selects to Enlarger (${printSize}")`}
                </span>
              </FilmButton>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
