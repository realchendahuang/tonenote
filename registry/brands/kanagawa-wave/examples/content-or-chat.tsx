import { BookOpen, Brush, Layers, Send } from "lucide-react";
import * as React from "react";
import {
  KnwBadge,
  KnwButton,
  KnwIcon,
  KnwInput,
  type KnwBadgeTone,
  type KnwLocale,
} from "../primitives";

interface StudioNote {
  id: string;
  time: string;
  printer: string;
  plate: string;
  tone: KnwBadgeTone;
  body: { zh: string; en: string };
}

const INITIAL_NOTES: StudioNote[] = [
  {
    id: "k1",
    time: "14:05",
    printer: "K. Sato",
    plate: "SUMI-01",
    tone: "wave",
    body: {
      zh: "首道松烟墨主版试印完毕，富士白文字在 #1f1f28 深墨上边缘清晰无晕染。",
      en: "Key sumi block proofed cleanly; Fuji White type lifts off #1f1f28 with crisp contrast.",
    },
  },
  {
    id: "k2",
    time: "14:42",
    printer: "Lin Yu",
    plate: "HANKO-04",
    tone: "red",
    body: {
      zh: "莲纸浅色版将秋朱印调深至 #a82d3e，钤印落款在 #f2ecbc 桑皮纸上依然端正醒目。",
      en: "Deepened Lotus Autumn Red to #a82d3e so vermilion hanko seals stay razor-sharp on #f2ecbc washi.",
    },
  },
];

const REGISTRATION_PLATES = [
  { id: "key", step: "01", tone: "neutral" as const, zh: "松烟墨主线版", en: "Sumi Key Block" },
  { id: "wave", step: "02", tone: "wave" as const, zh: "普鲁士浪蓝版", en: "Crystal Blue Wave" },
  { id: "carp", step: "03", tone: "carp" as const, zh: "锦鲤金月色版", en: "Carp Yellow Wash" },
  { id: "hanko", step: "04", tone: "red" as const, zh: "秋朱落款印版", en: "Autumn Red Hanko" },
];

export default function KanagawaWaveContentOrChat({ locale = "zh" }: { locale?: KnwLocale }) {
  const isZh = locale === "zh";
  const [notes, setNotes] = React.useState<StudioNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");
  const [selectedPlate, setSelectedPlate] = React.useState<string>("wave");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `k-${Date.now()}`,
        time: "15:10",
        printer: isZh ? "工坊技师" : "Printmaker",
        plate: selectedPlate.toUpperCase(),
        tone: "carp",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div className="knw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        <article className="knw-card min-w-0 space-y-5 p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <KnwBadge tone="carp">
              <KnwIcon icon={BookOpen} size="xs" />
              {isZh ? "浮世工艺志 · 第 36 景" : "PRINTMAKING JOURNAL · VIEW 36"}
            </KnwBadge>
            <KnwBadge tone="wave">WAVE · LOTUS</KnwBadge>
          </div>

          <h1 className="knw-display text-2xl font-semibold leading-snug text-[var(--knw-ink)] sm:text-3xl">
            {isZh
              ? "从樱木套印到编辑器配色：松烟墨与普鲁士蓝的跨世纪对话"
              : "From Cherrywood Key Blocks to Digital Craft: Sumi Ink & Prussian Wave Blue"}
          </h1>

          <div className="max-w-[64ch] space-y-4 text-sm leading-7 text-[var(--knw-ink-sub)]">
            <p>
              {isZh
                ? "江户浮世绘之所以历经两百年依然沉着耐看，在于每块木刻色版都服从严格的套印克制：松烟黑勾勒结构骨架，普鲁士蓝渲染巨浪体量，温暖桑皮和纸留白呼吸，而朱红印章只在画幅一角定调。"
                : "Edo woodblock prints endure because every carved color plate observes discipline: pine-soot sumi ink defines structure, Prussian blue carries wave volume, warm washi breathes, and cinnabar hanko seals punctuate a single corner."}
            </p>
            <p>
              {isZh
                ? "在神奈川浪墨数字体系里，这一原则转化为清晰的界面层次：Wave 暗色以 #1f1f28 承载富士白正文，Lotus 浅色以 #f2ecbc 莲纸回归手作温度，所有矿物语义色均经双模式 AA 校验。"
                : "Translated to code and prose, Sumi Ink holds Fuji White copy in Wave dark mode while Lotus restores sunlit washi warmth in daylight—with every mineral hue calibrated to WCAG AA."}
            </p>
          </div>

          <div className="knw-panel-deep space-y-3 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="knw-mono text-xs font-semibold uppercase tracking-[0.08em] text-[var(--knw-carp-text)]">
                {isZh ? "四道套色木刻层阶" : "Four-Plate Registration Stack"}
              </span>
              <KnwIcon icon={Layers} size="xs" className="text-[var(--knw-wave-text)]" />
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {REGISTRATION_PLATES.map((plate) => {
                const active = selectedPlate === plate.id;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedPlate(plate.id)}
                    style={{ borderRadius: "var(--knw-radius-ctrl)" }}
                    className={[
                      "knw-transition flex cursor-pointer items-center justify-between gap-2 border p-3 text-left",
                      active
                        ? "border-[var(--knw-wave)] bg-[var(--knw-wave-soft)]"
                        : "border-[var(--knw-rule)] bg-[var(--knw-bg-surface)] hover:border-[var(--knw-wave)]/60",
                    ].join(" ")}
                  >
                    <div className="min-w-0">
                      <div className="knw-mono text-[11px] text-[var(--knw-ink-muted)]">
                        PLATE {plate.step}
                      </div>
                      <div className="truncate text-xs font-semibold text-[var(--knw-ink)]">
                        {isZh ? plate.zh : plate.en}
                      </div>
                    </div>
                    <KnwBadge tone={plate.tone}>{plate.id}</KnwBadge>
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        <aside className="knw-card flex min-w-0 flex-col justify-between space-y-4 p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--knw-rule)] pb-3">
              <div className="flex items-center gap-2">
                <KnwIcon icon={Brush} size="sm" className="text-[var(--knw-wave-text)]" />
                <h2 className="knw-display text-base font-semibold text-[var(--knw-ink)]">
                  {isZh ? "工坊套印校样记录" : "Workshop Proofing Notes"}
                </h2>
              </div>
              <KnwBadge tone="red">{notes.length}</KnwBadge>
            </div>

            <div className="space-y-3">
              {notes.map((n) => (
                <div key={n.id} className="knw-panel-deep knw-ink-settle space-y-1.5 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-[var(--knw-ink)]">
                        {n.printer}
                      </span>
                      <KnwBadge tone={n.tone}>{n.plate}</KnwBadge>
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
            className="space-y-2.5 border-t border-[var(--knw-rule)] pt-4"
          >
            <KnwInput
              label={isZh ? "写入套印批注" : "Log Registration Note"}
              placeholder={
                isZh ? "记录套色对位或纸色观感..." : "Record pigment balance or ink weight..."
              }
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <KnwButton type="submit" variant="wave" className="w-full">
              <KnwIcon icon={Send} size="xs" />
              {isZh ? "钤印存档" : "Stamp & Record"}
            </KnwButton>
          </form>
        </aside>
      </div>
    </div>
  );
}
