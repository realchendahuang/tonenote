import { BookOpen, Brush, Eye, Layers, Send } from "lucide-react";
import * as React from "react";
import {
  KnwBadge,
  KnwButton,
  KnwHankoSeal,
  KnwIcon,
  KnwInput,
  KnwWoodblockPlate,
  type KnwBadgeTone,
  type KnwEdition,
  type KnwLocale,
  type KnwPlateLayers,
} from "../primitives";

interface StudioNote {
  id: string;
  time: string;
  printer: string;
  plate: "sumi" | "wave" | "carp" | "hanko";
  plateLabel: string;
  tone: KnwBadgeTone;
  body: { zh: string; en: string };
}

const INITIAL_NOTES: StudioNote[] = [
  {
    id: "k1",
    time: "14:05",
    printer: "K. Sato",
    plate: "sumi",
    plateLabel: "SUMI-01",
    tone: "neutral",
    body: {
      zh: "首道松烟墨主版试印完毕，富士白文字在 #1f1f28 深墨上边缘清晰无晕染，长篇阅读毫无眩光。",
      en: "Key sumi block proofed cleanly; Fuji White type lifts off #1f1f28 with razor-sharp, zero-halation contrast.",
    },
  },
  {
    id: "k2",
    time: "14:28",
    printer: "H. Takahashi",
    plate: "wave",
    plateLabel: "WAVE-02",
    tone: "wave",
    body: {
      zh: "普鲁士浪蓝（#7e9cd8）与春泉青飞沫（#7fb4ca）在樱木二版叠印时层次分明，Treesitter 函数与属性一目了然。",
      en: "Prussian Crystal Blue (#7e9cd8) and Spring Blue spray (#7fb4ca) separate functions from properties cleanly.",
    },
  },
  {
    id: "k3",
    time: "14:42",
    printer: "Lin Yu",
    plate: "hanko",
    plateLabel: "HANKO-04",
    tone: "red",
    body: {
      zh: "莲纸浅色版将秋朱印调深至 #a82d3e，钤印落款在 #f2ecbc 桑皮纸上依然端正醒目。",
      en: "Deepened Lotus Autumn Red to #a82d3e so vermilion hanko seals stay crisp and accessible on #f2ecbc washi.",
    },
  },
];

const CHAPTERS = [
  {
    id: "sumi" as const,
    step: "PLATE 01",
    kanji: "松煙",
    tone: "neutral" as const,
    title: { zh: "松烟墨主线版 · 结构骨架", en: "Sumi Key Block · Structural Spine" },
    hex: "#1f1f28 / #dcd7ba",
    essay: {
      zh: "浮世绘套印的第一步永远是墨版（Sumi-ban）。以陈年松烟研墨压印出全画骨架，决定视觉重量与留白呼吸。在 Kanagawa Wave 中，这对应 sumiInk0–sumiInk5 六阶松烟墨画布，摒弃冷硬纯黑，为长时编码保留温润墨气。",
      en: "Every Edo woodblock print begins with the sumi-ban key block. Pine-soot ink carves structure and negative space before a single color touches paper. Kanagawa Wave translates this into six sumiInk strata (#16161d through #363646) that eliminate pure-black halation.",
    },
  },
  {
    id: "wave" as const,
    step: "PLATE 02",
    kanji: "浪藍",
    tone: "wave" as const,
    title: { zh: "柏林普鲁士蓝 · 巨浪体量", en: "Prussian Wave Blue · Volume & Focus" },
    hex: "#223249 / #7e9cd8",
    essay: {
      zh: "1830 年代舶来颜料「贝洛蓝（Prussian Blue）」彻底革新了江户版画，使北斋得以用深浅数道蓝版叠出《神奈川冲浪里》的怒涛纵深。界面中我们以 Crystal Blue 承接焦点边框与函数调用，绝不以浮夸霓虹喧宾夺主。",
      en: "Imported Prussian Blue (bero-ai) transformed 1830s Edo printmaking, allowing Hokusai to layer deep ocean swells and bright spray. In UI design, Crystal Blue (#7e9cd8) and Spring Blue (#7fb4ca) anchor focus rings and syntax without neon glare.",
    },
  },
  {
    id: "carp" as const,
    step: "PLATE 03",
    kanji: "蓮紙",
    tone: "carp" as const,
    title: { zh: "桑皮莲纸与锦鲤金 · 昼光温度", en: "Lotus Washi & Carp Gold · Daylight Warmth" },
    hex: "#f2ecbc / #e6c384",
    essay: {
      zh: "未经漂白的越前桑皮和纸带着柔和象牙暖黄，与雌黄锦鲤金交相辉映。切换到 Lotus 浅色模式时，画布转为 #f2ecbc 温润莲纸配松烟深墨，让日间文档评审如同捧读江户手拓版画册。",
      en: "Unbleached Echizen mulberry washi carries a warm ochre tone that harmonizes with orpiment Carp Yellow. Kanagawa Lotus (#f2ecbc) brings that tactile paper calm to daylight editing.",
    },
  },
  {
    id: "hanko" as const,
    step: "PLATE 04",
    kanji: "秋朱",
    tone: "red" as const,
    title: { zh: "辰砂落款朱印 · 克制警示", en: "Cinnabar Hanko Seal · Disciplined Alerts" },
    hex: "#c34043 / #b3383b",
    essay: {
      zh: "整幅浮世绘中最醒目的朱砂红永远只占方寸之地——画师的落款印章。遵循同一原则，Autumn Red 只用于校验报错、破坏性动作与落款定版印鉴，以极小面积换取最高识别效率。",
      en: "The vividest vermilion in an Edo print occupies less than one square inch: the artist's hanko seal. Likewise, Autumn Red is reserved strictly for validation alerts, destructive confirmations, and final proofing seals.",
    },
  },
];

export default function KanagawaWaveContentOrChat({ locale = "zh" }: { locale?: KnwLocale }) {
  const isZh = locale === "zh";
  const [selectedChapter, setSelectedChapter] = React.useState<"sumi" | "wave" | "carp" | "hanko">(
    "wave"
  );
  const [edition, setEdition] = React.useState<KnwEdition>("wave");
  const [plates, setPlates] = React.useState<KnwPlateLayers>({
    sumi: true,
    wave: true,
    carp: true,
    hanko: true,
  });
  const [offsetPx, setOffsetPx] = React.useState(0);
  const [noteFilter, setNoteFilter] = React.useState<"all" | "sumi" | "wave" | "carp" | "hanko">(
    "all"
  );
  const [notes, setNotes] = React.useState<StudioNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");

  const activeChapter = CHAPTERS.find((c) => c.id === selectedChapter) ?? CHAPTERS[1];

  const visibleNotes =
    noteFilter === "all" ? notes : notes.filter((item) => item.plate === noteFilter);

  const togglePlate = (key: keyof KnwPlateLayers) => {
    setPlates((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const toneMap: Record<"sumi" | "wave" | "carp" | "hanko", KnwBadgeTone> = {
      sumi: "neutral",
      wave: "wave",
      carp: "carp",
      hanko: "red",
    };
    setNotes((prev) => [
      ...prev,
      {
        id: `k-${Date.now()}`,
        time: "15:18",
        printer: isZh ? "工坊技师" : "Printmaker",
        plate: selectedChapter,
        plateLabel: `${selectedChapter.toUpperCase()}-0${prev.length + 1}`,
        tone: toneMap[selectedChapter],
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div className="knw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        {/* Left Monograph & Interactive 4-Plate Registration Proofing Lab */}
        <article className="knw-kento-frame min-w-0 space-y-6 p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <KnwHankoSeal label="工藝" size="sm" />
              <KnwBadge tone="carp">
                <KnwIcon icon={BookOpen} size="xs" />
                {isZh ? "浮世工艺志 · 第 36 景" : "PRINTMAKING MONOGRAPH · VIEW 36"}
              </KnwBadge>
            </div>
            <div className="flex items-center gap-1.5">
              {(["wave", "dragon", "lotus"] as const).map((ed) => (
                <KnwButton
                  key={ed}
                  size="sm"
                  variant={edition === ed ? "wave" : "outline"}
                  onClick={() => setEdition(ed)}
                >
                  {ed.toUpperCase()}
                </KnwButton>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="knw-display text-2xl leading-snug font-semibold text-[var(--knw-ink)] sm:text-3xl">
              {isZh
                ? "从樱木套印到编辑器配色：松烟墨与普鲁士蓝的跨世纪对话"
                : "From Cherrywood Key Blocks to Digital Craft: Sumi Ink & Prussian Wave Blue"}
            </h1>
            <p className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">
              {isZh
                ? "富岳浪墨工坊 · 色彩套印技法手记 · KENTO 对位实测"
                : "FUGAKU WAVE STUDIO · EDO COLOR SEPARATION NOTES · KENTO REGISTRATION"}
            </p>
          </div>

          {/* Interactive Misregistration & Layer Proof Plate */}
          <div className="space-y-3">
            <KnwWoodblockPlate
              edition={edition}
              plates={plates}
              misregisterPx={offsetPx}
              caption={
                isZh
                  ? "互动试印台 · 拨动下方套印偏移或开关色版观察木刻层叠"
                  : "Interactive Proofing Press · Toggle ink blocks or test Kento offset"
              }
            />

            <div className="knw-panel-deep flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                {(["sumi", "wave", "carp", "hanko"] as const).map((key) => (
                  <KnwButton
                    key={key}
                    size="sm"
                    variant={plates[key] ? "surface" : "outline"}
                    aria-pressed={plates[key]}
                    onClick={() => togglePlate(key)}
                  >
                    <KnwIcon icon={Eye} size="xs" />
                    {key.toUpperCase()}
                  </KnwButton>
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <span className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">
                  {isZh ? "对位偏移:" : "Offset:"}
                </span>
                {[0, 2, 4].map((px) => (
                  <KnwButton
                    key={px}
                    size="sm"
                    variant={offsetPx === px ? "carp" : "outline"}
                    onClick={() => setOffsetPx(px)}
                  >
                    {px === 0 ? "0px" : `+${px}px`}
                  </KnwButton>
                ))}
              </div>
            </div>
          </div>

          {/* Four Interactive Edo Chapter Cards */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="knw-mono text-xs font-semibold tracking-[0.08em] text-[var(--knw-carp-text)] uppercase">
                {isZh ? "选择套色木刻章节精读" : "Select Woodblock Plate Chapter"}
              </span>
              <KnwIcon icon={Layers} size="xs" className="text-[var(--knw-wave-text)]" />
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {CHAPTERS.map((chap) => {
                const active = selectedChapter === chap.id;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedChapter(chap.id)}
                    style={{ borderRadius: "var(--knw-radius-ctrl)" }}
                    className={[
                      "knw-transition flex cursor-pointer items-center justify-between gap-2 border p-3 text-left",
                      active
                        ? "border-[var(--knw-wave)] bg-[var(--knw-wave-soft)]"
                        : "border-[var(--knw-rule)] bg-[var(--knw-bg-deep)] hover:border-[var(--knw-wave)]/60",
                    ].join(" ")}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="knw-cartouche knw-display shrink-0 px-1.5 py-0.5 text-xs font-bold text-[var(--knw-ink)]">
                        {chap.kanji}
                      </span>
                      <div className="min-w-0">
                        <div className="knw-mono text-[10px] text-[var(--knw-ink-muted)]">
                          {chap.step}
                        </div>
                        <div className="truncate text-xs font-semibold text-[var(--knw-ink)]">
                          {isZh ? chap.title.zh : chap.title.en}
                        </div>
                      </div>
                    </div>
                    <KnwBadge tone={chap.tone}>{chap.id}</KnwBadge>
                  </button>
                );
              })}
            </div>

            {/* Active Chapter Long-Form Essay */}
            <div className="knw-panel-deep knw-ink-settle space-y-2.5 p-4" key={activeChapter.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
                  {isZh ? activeChapter.title.zh : activeChapter.title.en}
                </h2>
                <span className="knw-mono text-[11px] text-[var(--knw-wave-text)]">
                  {activeChapter.hex}
                </span>
              </div>
              <p className="max-w-[64ch] text-sm leading-7 text-[var(--knw-ink-sub)]">
                {isZh ? activeChapter.essay.zh : activeChapter.essay.en}
              </p>
            </div>
          </div>
        </article>

        {/* Right Workshop Proofing Notes & Hanko Stamp Composer */}
        <aside className="knw-kento-frame flex min-w-0 flex-col justify-between space-y-4 p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--knw-rule)] pb-3">
              <div className="flex items-center gap-2">
                <KnwIcon icon={Brush} size="sm" className="text-[var(--knw-wave-text)]" />
                <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
                  {isZh ? "工坊套印校样记录" : "Workshop Proofing Log"}
                </h2>
              </div>
              <KnwBadge tone="red">{visibleNotes.length}</KnwBadge>
            </div>

            {/* Filter pills by plate */}
            <div className="flex flex-wrap gap-1.5">
              {(["all", "sumi", "wave", "carp", "hanko"] as const).map((f) => (
                <KnwButton
                  key={f}
                  size="sm"
                  variant={noteFilter === f ? "wave" : "outline"}
                  onClick={() => setNoteFilter(f)}
                >
                  {f === "all" ? (isZh ? "全部" : "ALL") : f.toUpperCase()}
                </KnwButton>
              ))}
            </div>

            <div className="space-y-3">
              {visibleNotes.map((n) => (
                <div key={n.id} className="knw-panel-deep knw-ink-settle space-y-1.5 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[var(--knw-ink)]">
                        {n.printer}
                      </span>
                      <KnwBadge tone={n.tone}>{n.plateLabel}</KnwBadge>
                    </div>
                    <span className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">
                      {n.time}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--knw-ink-sub)]">
                    {isZh ? n.body.zh : n.body.en}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-3 border-t border-[var(--knw-rule)] pt-4"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="knw-mono text-[var(--knw-ink-muted)]">
                {isZh ? "当前归档色版：" : "Tagging Plate:"}
              </span>
              <KnwBadge tone={activeChapter.tone}>{selectedChapter.toUpperCase()}</KnwBadge>
            </div>
            <KnwInput
              label={isZh ? "写入套印批注" : "Log Registration Note"}
              placeholder={
                isZh
                  ? "记录套色对位、墨层厚度或和纸观感..."
                  : "Record pigment balance, kento lock, or ink weight..."
              }
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <KnwButton type="submit" variant="hanko" className="w-full">
              <KnwIcon icon={Send} size="xs" />
              {isZh ? "钤朱印存档" : "Stamp & Archive Note"}
            </KnwButton>
          </form>
        </aside>
      </div>
    </div>
  );
}
