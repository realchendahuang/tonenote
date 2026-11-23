import { BookOpen, Clock, Coffee, Feather, Pause, Play, RotateCcw, Send } from "lucide-react";
import * as React from "react";
import {
  NrdBadge,
  NrdButton,
  NrdDivider,
  NrdEditorialPlate,
  NrdIcon,
  NrdInput,
  type NrdLocale,
} from "../primitives";

interface ReaderLetter {
  id: string;
  author: string;
  city: { zh: string; en: string };
  date: string;
  body: { zh: string; en: string };
}

const INITIAL_LETTERS: ReaderLetter[] = [
  {
    id: "let-1",
    author: "Astrid Lind",
    city: { zh: "哥德堡", en: "Gothenburg" },
    date: "NOV 18",
    body: {
      zh: "读完北向窗这一节，我把客厅多余的杂物收进木箱，傍晚四点的斜光终于落在了那张旧餐桌上。",
      en: "After reading the north-window chapter, I cleared our oak table—the 4 PM winter light finally rested on raw grain.",
    },
  },
  {
    id: "let-2",
    author: "林溪",
    city: { zh: "杭州 · 龙井路", en: "Hangzhou" },
    date: "NOV 21",
    body: {
      zh: "用 80 度水温慢慢泡一壶焙茶，把手机放到玄关，是这周最安静的二十分钟。",
      en: "Leaving my phone by the door while steeping roasted tea at 80°C gave me the calmest twenty minutes all week.",
    },
  },
];

const TIMER_PRESETS = [
  { id: "sencha", seconds: 180, label: { zh: "三分钟焙茶静候", en: "3m Hojicha Steep" } },
  { id: "breath", seconds: 300, label: { zh: "五分钟冬窗静息", en: "5m Quiet Breath" } },
];

function formatClock(secs: number) {
  const m = Math.floor(secs / 60)
    .toString()
    .padStart(2, "0");
  const s = (secs % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

export default function NordicKinfolkContent({ locale = "zh" }: { locale?: NrdLocale }) {
  const isZh = locale === "zh";
  const [presetId, setPresetId] = React.useState("sencha");
  const [remaining, setRemaining] = React.useState(180);
  const [running, setRunning] = React.useState(false);

  const [letters, setLetters] = React.useState<ReaderLetter[]>(INITIAL_LETTERS);
  const [readerName, setReaderName] = React.useState("");
  const [readerNote, setReaderNote] = React.useState("");
  const [noteError, setNoteError] = React.useState<string | undefined>(undefined);

  React.useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const selectPreset = (id: string, seconds: number) => {
    setPresetId(id);
    setRunning(false);
    setRemaining(seconds);
  };

  const handleSubmitLetter = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanBody = readerNote.trim();
    if (cleanBody.length < 4) {
      setNoteError(
        isZh ? "请写下至少四个字的阅读感受。" : "Please share at least a short reflection."
      );
      return;
    }
    setNoteError(undefined);
    const author = readerName.trim() || (isZh ? "素舍读者" : "Quiet Reader");
    setLetters((prev) => [
      {
        id: `let-${Date.now()}`,
        author,
        city: { zh: "冬日窗畔", en: "By the Window" },
        date: "TODAY",
        body: { zh: cleanBody, en: cleanBody },
      },
      ...prev,
    ]);
    setReaderName("");
    setReaderNote("");
  };

  return (
    <div className="nrd-root nrd-linen-weave min-h-full w-full overflow-x-hidden px-5 py-10 sm:px-10 sm:py-14">
      <article className="mx-auto max-w-5xl space-y-12">
        {/* Essay Header */}
        <header
          style={{ borderColor: "var(--nrd-rule)" }}
          className="space-y-5 border-b pb-10 text-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <NrdBadge tone="clay">{isZh ? "长文随笔 · NO. 14" : "ESSAY · ISSUE 14"}</NrdBadge>
            <span className="nrd-mono text-[11px] tracking-[0.16em] text-[var(--nrd-ink-muted)] uppercase">
              {isZh ? "文 / 索伦·霍姆 · 阅读约 6 分钟" : "BY SØREN HOLM · 6 MIN READ"}
            </span>
          </div>
          <h1 className="nrd-serif mx-auto max-w-3xl text-4xl leading-[1.12] font-normal text-[var(--nrd-ink)] sm:text-5xl">
            {isZh
              ? "在十一月的微光里，与一件素陶共处"
              : "Living with Unfired Silence in November Light"}
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-[1.85] text-[var(--nrd-ink-secondary)]">
            {isZh
              ? "当北纬五十五度的黄昏提前在下午三点半降临，空间不再靠亮度证明存在，而是由亚麻的纹理、陶土的微温与茶杯轻落桌面的声响丈量时间。"
              : "When dusk arrives at half past three along the 55th parallel, a room measures time not by brightness, but by linen grain, warm clay, and the quiet placement of a teacup."}
          </p>
        </header>

        {/* Main Essay + Side Margin Notes & Quiet Tea Timer */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Prose Column */}
          <div className="min-w-0 space-y-7 lg:col-span-8">
            <NrdEditorialPlate
              variant="window"
              caption={
                isZh
                  ? "图一 · 哥本哈根老城北向公寓的冬日午后投影"
                  : "Plate I · Afternoon winter light across lime-washed walls in Christianshavn"
              }
              indexCode="PP. 42–43"
            />

            <div className="space-y-5 text-[15px] leading-[1.95] text-[var(--nrd-ink-secondary)]">
              <p>
                {isZh
                  ? "我们常常误以为极简等于清空一切，其实北欧语境中的留白更接近“给器物呼吸的余地”。一张原木长桌不必摆满装饰，只需一只历经烧结收缩的粗陶碗、两块未漂白亚麻餐巾，便足以让人的视线慢下来。"
                  : "Minimalism is often mistaken for emptiness, yet Scandinavian quietude is closer to giving ordinary things room to breathe. An oak table needs no ornament beyond a single kiln-contracted bowl and two unbleached linen napkins."}
              </p>

              <blockquote
                style={{
                  borderColor: "var(--nrd-clay)",
                  backgroundColor: "var(--nrd-bg-elevated)",
                }}
                className="nrd-serif my-6 border-l-2 px-6 py-5 text-2xl leading-relaxed text-[var(--nrd-ink)] italic"
              >
                {isZh
                  ? "“真正持久的器物从不喧哗，它只是在每个相似的清晨接住你递出的温度。”"
                  : "“An honest object never competes for attention; it simply holds the warmth of your hand each morning.”"}
              </blockquote>

              <p>
                {isZh
                  ? "在博恩霍尔姆岛的海岸陶坊里，制陶人把泥胚搁置在木架上自然阴干七天，再以低火慢焙。他常说，急于求成的器皿容易在釉面留下紧绷的裂纹；人亦如此，每天留出一刻钟听水沸、看云影，才算真正住进了自己的季节。"
                  : "Inside a coastal kiln on Bornholm, raw vessels air-dry on pine planks for seven days before meeting low fire. Rushed clay cracks under tension; human days are no different. Fifteen unhurried minutes watching steam rise returns us to our season."}
              </p>
            </div>
          </div>

          {/* Right Margin Column: Ritual Steep Timer + Editorial Note */}
          <aside className="min-w-0 space-y-6 lg:col-span-4">
            <div
              style={{
                backgroundColor: "var(--nrd-bg-elevated)",
                borderColor: "var(--nrd-rule)",
                borderRadius: "var(--nrd-radius-sm)",
              }}
              className="space-y-5 border p-5"
            >
              <div className="flex items-center justify-between">
                <span className="nrd-mono flex items-center gap-1.5 text-[11px] tracking-[0.14em] text-[var(--nrd-sage-text)] uppercase">
                  <NrdIcon icon={Coffee} size="xs" />
                  <span>{isZh ? "伴读茶歇计时" : "READING RITUAL CLOCK"}</span>
                </span>
                <span
                  style={{
                    backgroundColor: running ? "var(--nrd-sage)" : "var(--nrd-rule-strong)",
                  }}
                  className={`h-2 w-2 rounded-full ${running ? "nrd-breath-pulse" : ""}`}
                />
              </div>

              <div className="py-2 text-center">
                <div className="nrd-mono text-4xl font-normal tracking-[0.08em] text-[var(--nrd-ink)]">
                  {formatClock(remaining)}
                </div>
                <p className="mt-1 text-xs text-[var(--nrd-ink-muted)]">
                  {remaining === 0
                    ? isZh
                      ? "茶汤已成，请慢慢品饮。"
                      : "Steep complete. Enjoy slowly."
                    : isZh
                      ? "静候水汽散开，不切出此页"
                      : "Stay unhurried until the chime"}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {TIMER_PRESETS.map((p) => {
                  const active = presetId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => selectPreset(p.id, p.seconds)}
                      style={{
                        backgroundColor: active ? "var(--nrd-bg-surface)" : "transparent",
                        borderColor: active ? "var(--nrd-sage)" : "var(--nrd-rule)",
                        color: active ? "var(--nrd-ink)" : "var(--nrd-ink-secondary)",
                        borderRadius: "var(--nrd-radius-sm)",
                      }}
                      className="nrd-transition flex items-center justify-between border px-3 py-2 text-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)]"
                    >
                      <span>{p.label[locale]}</span>
                      <span className="nrd-mono text-[10px] text-[var(--nrd-ink-muted)]">
                        {Math.floor(p.seconds / 60)}m
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <NrdButton variant="sage" className="flex-1" onClick={() => setRunning((r) => !r)}>
                  <NrdIcon icon={running ? Pause : Play} size="xs" />
                  <span>{running ? (isZh ? "暂停" : "Pause") : isZh ? "开始静候" : "Begin"}</span>
                </NrdButton>
                <NrdButton
                  variant="outline"
                  aria-label={isZh ? "重置计时" : "Reset clock"}
                  onClick={() => {
                    const current = TIMER_PRESETS.find((p) => p.id === presetId);
                    setRunning(false);
                    setRemaining(current ? current.seconds : 180);
                  }}
                >
                  <NrdIcon icon={RotateCcw} size="xs" />
                </NrdButton>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--nrd-bg-surface)",
                borderColor: "var(--nrd-rule)",
                borderRadius: "var(--nrd-radius-sm)",
              }}
              className="space-y-3 border p-5"
            >
              <div className="nrd-mono flex items-center gap-1.5 text-[10px] tracking-[0.16em] text-[var(--nrd-clay-text)] uppercase">
                <NrdIcon icon={BookOpen} size="xs" />
                <span>{isZh ? "页边注记 · MARGIN NOTE" : "MARGIN NOTE"}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--nrd-ink-secondary)]">
                {isZh
                  ? "本文纸本版印刷于 115g 无涂布瑞典原浆纸，油墨采用植物大豆基质，翻阅时呈现温润微哑反光。"
                  : "The print edition is pressed on 115gsm uncoated Swedish pulp with soy ink for soft, glare-free reading."}
              </p>
              <div className="nrd-mono flex items-center gap-1.5 pt-1 text-[10px] text-[var(--nrd-ink-muted)]">
                <NrdIcon icon={Clock} size="xs" />
                <span>ISBN 978-87-94102-14-8</span>
              </div>
            </div>
          </aside>
        </div>

        <NrdDivider label={isZh ? "读者书信栏 · CORRESPONDENCE" : "READER CORRESPONDENCE"} />

        {/* Calm Reader Reflections Ledger */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <h2 className="nrd-serif text-3xl font-normal text-[var(--nrd-ink)]">
              {isZh ? "来自窗畔的回信" : "Letters from Readers"}
            </h2>
            <div className="space-y-4">
              {letters.map((letter) => (
                <div
                  key={letter.id}
                  style={{
                    backgroundColor: "var(--nrd-bg-elevated)",
                    borderColor: "var(--nrd-rule)",
                    borderRadius: "var(--nrd-radius-sm)",
                  }}
                  className="space-y-2 border p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[var(--nrd-ink)]">
                      {letter.author}
                    </span>
                    <span className="nrd-mono text-[10px] tracking-[0.14em] text-[var(--nrd-ink-muted)] uppercase">
                      {letter.city[locale]} · {letter.date}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--nrd-ink-secondary)]">
                    {letter.body[locale]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmitLetter}
            style={{
              backgroundColor: "var(--nrd-bg-elevated)",
              borderColor: "var(--nrd-rule)",
              borderRadius: "var(--nrd-radius-sm)",
            }}
            className="min-w-0 space-y-4 self-start border p-6 lg:col-span-5"
          >
            <div className="flex items-center gap-2">
              <NrdIcon icon={Feather} size="sm" className="text-[var(--nrd-clay-text)]" />
              <h3 className="nrd-serif text-2xl font-normal text-[var(--nrd-ink)]">
                {isZh ? "寄出一则短笺" : "Leave a Quiet Note"}
              </h3>
            </div>
            <NrdInput
              label={isZh ? "署名（选填）" : "Name (Optional)"}
              value={readerName}
              onChange={(e) => setReaderName(e.target.value)}
              placeholder={isZh ? "您的称呼" : "Your name"}
            />
            <NrdInput
              label={isZh ? "阅读随感" : "Your Reflection"}
              value={readerNote}
              onChange={(e) => {
                setReaderNote(e.target.value);
                if (noteError) setNoteError(undefined);
              }}
              error={noteError}
              placeholder={
                isZh ? "写下此刻窗外的光影或读后感..." : "Share a quiet thought from your room..."
              }
            />
            <NrdButton type="submit" variant="primary" className="w-full">
              <NrdIcon icon={Send} size="xs" />
              <span>{isZh ? "收入读者信笺" : "Post to Ledger"}</span>
            </NrdButton>
          </form>
        </section>
      </article>
    </div>
  );
}
