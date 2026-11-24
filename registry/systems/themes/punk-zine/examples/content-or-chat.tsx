import { Megaphone, Paperclip, Printer, Scissors, Send } from "lucide-react";
import * as React from "react";
import {
  ZneBadge,
  ZneButton,
  ZneFlyerPlate,
  ZneIcon,
  ZneInput,
  ZneRansomStrip,
  ZneTapedCard,
  type ZneLocale,
} from "../primitives";

interface PitNote {
  id: string;
  handle: string;
  city: string;
  tilt: "left" | "right";
  body: { zh: string; en: string };
}

const INITIAL_NOTES: PitNote[] = [
  {
    id: "pit-1",
    handle: "KAI // 0dB",
    city: "SHANGHAI B2",
    tilt: "left",
    body: {
      zh: "昨晚在便利店 24 小时自助复印机连印了 80 份传单，墨粉差点断掉，反倒噪点质感拉满！",
      en: "Ran 80 flyers through a 24-hour corner shop copier at 2AM—toner nearly died and made the contrast unreal!",
    },
  },
  {
    id: "pit-2",
    handle: "RITA_XEROX",
    city: "GLASGOW",
    tilt: "right",
    body: {
      zh: "求换第 07 期与第 08 期原版，我这边有刚压好的双色荧光黄磁带折页。",
      en: "Looking to trade for issues #07 and #08! Got fresh acid-yellow stamped cassette J-cards ready to mail.",
    },
  },
];

export default function PunkZineContent({ locale = "zh" }: { locale?: ZneLocale }) {
  const isZh = locale === "zh";
  const [copies, setCopies] = React.useState(100);
  const [spotMagenta, setSpotMagenta] = React.useState(true);
  const [notes, setNotes] = React.useState<PitNote[]>(INITIAL_NOTES);
  const [handle, setHandle] = React.useState("");
  const [scribble, setScribble] = React.useState("");
  const [formErr, setFormErr] = React.useState<string | undefined>(undefined);

  const unitCents = spotMagenta ? 38 : 22;
  const totalUsd = ((copies * unitCents) / 100).toFixed(2);

  const handlePostNote = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = scribble.trim();
    if (clean.length < 4) {
      setFormErr(
        isZh ? "至少写下四个字再贴上墙！" : "Scribble at least 4 characters before taping!"
      );
      return;
    }
    setFormErr(undefined);
    setNotes((prev) => [
      {
        id: `pit-${Date.now()}`,
        handle: handle.trim().toUpperCase() || "ANON_PUNK",
        city: "LIVE TAPE",
        tilt: prev.length % 2 === 0 ? "left" : "right",
        body: { zh: clean, en: clean },
      },
      ...prev,
    ]);
    setHandle("");
    setScribble("");
  };

  return (
    <div className="zne-root zne-xerox-grain min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-8 sm:py-12">
      <article className="mx-auto max-w-5xl space-y-12">
        {/* Spread Header */}
        <header style={{ borderColor: "var(--zne-rule)" }} className="space-y-4 border-b-4 pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <ZneBadge tone="magenta">STATIC // #09 · PP. 14–15</ZneBadge>
            <ZneBadge tone="acid">{isZh ? "影印台实操专栏" : "COPY-SHOP HOW-TO"}</ZneBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <ZneRansomStrip tone="cutout" tilt="left" className="text-2xl sm:text-4xl">
              {isZh ? "一台投币复印机" : "ONE COIN-OP XEROX."}
            </ZneRansomStrip>
            <ZneRansomStrip tone="acid" tilt="right" className="text-2xl sm:text-4xl">
              {isZh ? "如何印出整场地下运动" : "ZERO PERMISSION."}
            </ZneRansomStrip>
          </div>
          <p className="zne-mono text-xs font-bold text-[var(--zne-ink-muted)] uppercase">
            {isZh
              ? "文 / 剪刀手 VERA · 手工拼贴版 · 2026 年 11 月"
              : "WORDS BY VERA CUTS · HAND-PASTED MASTER · NOV 2026"}
          </p>
        </header>

        {/* Double-Column Spread + Print-Run Estimator */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <ZneTapedCard tapePosition="corners" className="space-y-4">
              <ZneFlyerPlate
                variant="amp"
                stamp={
                  isZh
                    ? "图 01 // 地下室排练房与手写歌单拼贴"
                    : "FIG.01 // REHEARSAL STACK & HAND-INKED SETLIST"
                }
                edition="2ND GEN COPY"
              />
              <div className="space-y-4 text-sm leading-relaxed text-[var(--zne-ink-secondary)]">
                <p>
                  {isZh
                    ? "没人需要昂贵的印刷合同才配出版声音。一张 A4 再生新闻纸对折两次，就能装下整晚的演出记录、地下磁带乐评与给同城乐队的挑衅信。每一代重复复印带来的灰尘噪点与高反差断线，恰恰是最真实的现场签名。"
                    : "Nobody needs a publisher's contract to print a scene. Fold an A4 sheet of recycled newsprint twice and you have room for gig reports, cassette reviews, and open letters to every basement band in town. Every second-generation toner streak is proof it was touched by real hands."}
                </p>

                <blockquote
                  style={{
                    backgroundColor: "var(--zne-acid)",
                    color: "var(--zne-on-acid)",
                    borderColor: "var(--zne-rule)",
                  }}
                  className="zne-display zne-tilt-left border-2 p-4 text-lg leading-snug uppercase"
                >
                  {isZh
                    ? "“别等完美的字体或网格——把标题剪下来斜着贴，今晚十点前就发完！”"
                    : "“DON'T WAIT FOR PERFECT GRIDS — CUT THE HEADLINE CROOKED AND STAPLE BEFORE 10PM!”"}
                </blockquote>

                <p>
                  {isZh
                    ? "我们的法则很简单：正文老老实实摆正、保证黑墨清晰可读；把叛逆留给倾斜 1.5 度的勒索信标题条、热洋红印章、半透明牛皮胶带和可以随手剪下来的虚线入场券。"
                    : "Our rule is simple: keep body text dead-level and crisp enough to read in a dim stairwell, then unleash all the collage energy on -1.5deg ransom banners, magenta stamps, masking tape, and scissor-cut door coupons."}
                </p>
              </div>
            </ZneTapedCard>
          </div>

          {/* Right: DIY Copy-Shop Print Run Estimator */}
          <aside className="min-w-0 space-y-6 lg:col-span-5">
            <ZneTapedCard tapePosition="top" className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <span className="zne-mono inline-flex items-center gap-1.5 text-xs font-bold text-[var(--zne-magenta-text)] uppercase">
                  <ZneIcon icon={Printer} size="xs" />
                  <span>{isZh ? "影印印量成本估算器" : "COPY-SHOP RUN ESTIMATOR"}</span>
                </span>
                <ZneBadge tone="cutout">DIY CALC</ZneBadge>
              </div>

              <div className="space-y-3">
                <div className="zne-mono text-xs font-bold uppercase">
                  {isZh ? `印制份数：${copies} 册` : `PRINT RUN: ${copies} COPIES`}
                </div>
                <div className="flex flex-wrap gap-2">
                  {[50, 100, 150, 300].map((n) => (
                    <ZneButton
                      key={n}
                      variant={copies === n ? "acid" : "outline"}
                      size="sm"
                      onClick={() => setCopies(n)}
                    >
                      {n}×
                    </ZneButton>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <ZneButton
                  variant={spotMagenta ? "magenta" : "outline"}
                  size="sm"
                  onClick={() => setSpotMagenta(true)}
                >
                  {isZh ? "黑墨 + 洋红专色盖章" : "BLACK + MAGENTA STAMP"}
                </ZneButton>
                <ZneButton
                  variant={!spotMagenta ? "cutout" : "outline"}
                  size="sm"
                  onClick={() => setSpotMagenta(false)}
                >
                  {isZh ? "纯黑单色影印" : "RAW B&W XEROX"}
                </ZneButton>
              </div>

              <div
                style={{
                  backgroundColor: "var(--zne-bg-surface)",
                  borderColor: "var(--zne-rule)",
                }}
                className="border-2 border-dashed p-4"
              >
                <div className="zne-mono text-[11px] font-bold text-[var(--zne-ink-muted)] uppercase">
                  {isZh ? "预计纸张与碳粉总成本" : "ESTIMATED NEWSPRINT + TONER TOTAL"}
                </div>
                <div className="zne-display mt-1 text-3xl text-[var(--zne-magenta-text)]">
                  ${totalUsd}
                </div>
                <div className="zne-mono mt-1 text-[11px] text-[var(--zne-ink-secondary)]">
                  {isZh
                    ? `单册约 $${(unitCents / 100).toFixed(2)} · 含订书针与再生纸`
                    : `~$${(unitCents / 100).toFixed(2)} / copy incl. staples & 80gsm stock`}
                </div>
              </div>
            </ZneTapedCard>

            <div
              style={{ backgroundColor: "var(--zne-bg-elevated)" }}
              className="zne-hard-box space-y-2 p-4"
            >
              <div className="zne-mono inline-flex items-center gap-1.5 text-xs font-bold uppercase">
                <ZneIcon icon={Scissors} size="xs" />
                <span>{isZh ? "装订贴士" : "STAPLING TIP"}</span>
              </div>
              <p className="zne-typewriter text-xs leading-relaxed text-[var(--zne-ink-secondary)]">
                {isZh
                  ? "没有长臂订书机？把杂志摊平压在橡皮擦上，直接把订书针按穿透背面再用勺子弯平针脚！"
                  : "No long-arm stapler? Lay the open spine over a rubber eraser, press staples through, and bend prongs flat with a spoon!"}
              </p>
            </div>
          </aside>
        </div>

        {/* Letters to the Pit (Live Taped Wall) */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <ZneRansomStrip tone="magenta" tilt="left" className="text-xl">
              {isZh ? "地下读者贴墙留言 // PIT LETTERS" : "LETTERS TO THE PIT // TAPE WALL"}
            </ZneRansomStrip>
            <ZneBadge tone="paper">
              <ZneIcon icon={Paperclip} size="xs" />
              <span>{notes.length} PINNED</span>
            </ZneBadge>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12">
            <div className="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
              {notes.map((note) => (
                <ZneTapedCard
                  key={note.id}
                  tapePosition="top"
                  tilt={note.tilt}
                  className="space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2 border-b-2 border-dashed border-[var(--zne-rule)] pb-2">
                    <span className="zne-mono text-xs font-bold text-[var(--zne-magenta-text)]">
                      {note.handle}
                    </span>
                    <span className="zne-mono bg-[var(--zne-acid)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--zne-on-acid)]">
                      {note.city}
                    </span>
                  </div>
                  <p className="zne-typewriter text-xs leading-relaxed text-[var(--zne-ink)]">
                    {note.body[locale]}
                  </p>
                </ZneTapedCard>
              ))}
            </div>

            <form
              onSubmit={handlePostNote}
              style={{ backgroundColor: "var(--zne-bg-elevated)" }}
              className="zne-hard-box min-w-0 space-y-4 self-start p-5 lg:col-span-5"
            >
              <div className="flex items-center gap-2">
                <ZneIcon icon={Megaphone} size="sm" className="text-[var(--zne-magenta-text)]" />
                <h2 className="zne-display text-lg uppercase">
                  {isZh ? "贴上你的纸条" : "TAPE YOUR OWN NOTE"}
                </h2>
              </div>
              <ZneInput
                label={isZh ? "代号 / 乐队名" : "HANDLE / BAND"}
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder={isZh ? "例如：STATIC_KID" : "e.g. STATIC_KID"}
              />
              <ZneInput
                label={isZh ? "剪贴留言内容" : "SCRIBBLE MESSAGE"}
                value={scribble}
                onChange={(e) => {
                  setScribble(e.target.value);
                  if (formErr) setFormErr(undefined);
                }}
                error={formErr}
                placeholder={
                  isZh
                    ? "喊一句演出消息或换刊信息..."
                    : "Drop a gig shoutout or zine trade request..."
                }
              />
              <ZneButton type="submit" variant="acid" className="w-full">
                <ZneIcon icon={Send} size="xs" />
                <span>{isZh ? "撕胶带贴上墙" : "TAPE TO PIT WALL"}</span>
              </ZneButton>
            </form>
          </div>
        </section>
      </article>
    </div>
  );
}
