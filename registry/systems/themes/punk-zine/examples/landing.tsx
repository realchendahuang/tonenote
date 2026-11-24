import { ArrowRight, Calendar, Disc, MapPin, Megaphone, Scissors, Ticket, Zap } from "lucide-react";
import * as React from "react";
import {
  ZneBadge,
  ZneButton,
  ZneCoupon,
  ZneFlyerPlate,
  ZneIcon,
  ZneRansomStrip,
  ZneSafetyPinMark,
  ZneTapedCard,
  type ZneFlyerVariant,
  type ZneLocale,
} from "../primitives";

interface GigFlyer {
  id: string;
  date: string;
  door: string;
  plate: ZneFlyerVariant;
  tilt: "left" | "right";
  venue: { zh: string; en: string };
  lineup: string;
  title: { zh: string; en: string };
  note: { zh: string; en: string };
}

const GIG_FLYERS: GigFlyer[] = [
  {
    id: "gig-1",
    date: "FRI · NOV 27",
    door: "$5 / ALL AGES",
    plate: "amp",
    tilt: "left",
    venue: { zh: "锅炉房地下室 · B2", en: "BOILER ROOM B2" },
    lineup: "CONCRETE STATIC + WIRE CUTTERS + 0dB",
    title: { zh: "午夜失真反馈之夜", en: "MIDNIGHT FEEDBACK RIOT" },
    note: {
      zh: "自带耳塞。入场附赠手工双面复印折页歌词本与别针。",
      en: "Bring earplugs. Door includes hand-stapled lyric foldout & safety pin.",
    },
  },
  {
    id: "gig-2",
    date: "SAT · DEC 05",
    door: "$4 + 1 ZINE",
    plate: "cassette",
    tilt: "right",
    venue: { zh: "旧影印店二楼仓库", en: "2F COPY-SHOP LOFT" },
    lineup: "PAPER JAM + TAPE LOOP 77 + MONO CRASH",
    title: { zh: "C-60 盒带首发交换会", en: "C-60 BOOTLEG TAPE SWAP" },
    note: {
      zh: "携带任意自制小志即可免门票入场，现场开放两台老式复印机。",
      en: "Trade any DIY zine at the door for entry. Two coin-op copiers running live.",
    },
  },
  {
    id: "gig-3",
    date: "SUN · DEC 13",
    door: "FREE / DIY",
    plate: "safety-pin",
    tilt: "left",
    venue: { zh: "北码头废弃印刷厂", en: "NORTH DOCK PRESS HALL" },
    lineup: "SCISSOR WORKSHOPS + OPEN MIC NOISE",
    title: { zh: "剪贴拼版与油墨装订日", en: "CUT-AND-PASTE ZINE MARATHON" },
    note: {
      zh: "现场提供胶水、剪刀、旧报纸与牛皮胶带，三小时合编第 10 期。",
      en: "Glue sticks, scissors, newsprint & masking tape provided to assemble Issue #10.",
    },
  },
];

export default function PunkZineLanding({ locale = "zh" }: { locale?: ZneLocale }) {
  const isZh = locale === "zh";
  const [rsvpIds, setRsvpIds] = React.useState<string[]>(["gig-1"]);
  const [couponClipped, setCouponClipped] = React.useState(false);

  const toggleRsvp = (id: string) => {
    setRsvpIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="zne-root zne-xerox-grain min-h-full w-full overflow-x-hidden">
      {/* Top Cut-Out Masthead Bar */}
      <header
        style={{
          backgroundColor: "var(--zne-bg-surface)",
          borderColor: "var(--zne-rule)",
        }}
        className="border-b-4 px-4 py-4 sm:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <ZneSafetyPinMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="zne-display text-lg leading-none tracking-[-0.02em] text-[var(--zne-ink)] uppercase sm:text-xl">
                STATIC // ZINE #09
              </div>
              <div className="zne-mono mt-1 text-[10px] font-bold tracking-[0.14em] text-[var(--zne-magenta-text)] uppercase">
                {isZh
                  ? "噪点影印社 · 1979–2026 DIY 地下印制"
                  : "DIY XEROX PRESS · CUT & PASTE COLLECTIVE"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ZneBadge tone="acid">{isZh ? "限量 150 册" : "RUN OF 150"}</ZneBadge>
            <ZneBadge tone="cutout">
              <ZneIcon icon={Ticket} size="xs" />
              <span>{isZh ? `已贴墙 ${rsvpIds.length} 场` : `PINNED ${rsvpIds.length} GIGS`}</span>
            </ZneBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-8 sm:py-14">
        {/* Hero: Rotated Cut-Out Ransom Spread + Taped Cover Poster */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <ZneRansomStrip tone="acid" tilt="right" className="text-xs">
                {isZh ? "刚出复印机 · 滚烫碳粉" : "FRESH OFF THE COPIER · ISSUE #09"}
              </ZneRansomStrip>
              <ZneBadge tone="paper">80GSM NEWSPRINT</ZneBadge>
            </div>

            <div className="zne-stamp-slam space-y-2.5">
              <div>
                <ZneRansomStrip tone="cutout" tilt="left" className="text-3xl sm:text-5xl">
                  {isZh ? "把完美网格" : "RIP THE GRID."}
                </ZneRansomStrip>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <ZneRansomStrip tone="magenta" tilt="right" className="text-3xl sm:text-5xl">
                  {isZh ? "剪碎再贴上墙" : "XEROX LOUDER!"}
                </ZneRansomStrip>
              </div>
            </div>

            <p className="zne-typewriter max-w-xl text-sm leading-relaxed text-[var(--zne-ink-secondary)] sm:text-base">
              {isZh
                ? "《STATIC // ZINE #09》拒绝无菌排版与算法推荐：再生新闻纸、热洋红印章、荧光酸黄记号笔与订书机装订，记录本月十二场地下演出与独立磁带发行。"
                : "STATIC // ZINE #09 rejects sterile polish: raw recycled newsprint, hot magenta rubber stamps, acid highlighter strips, and saddle-stitched pages documenting twelve basement gigs and DIY cassette runs."}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <ZneButton variant="magenta" size="lg">
                <ZneIcon icon={Megaphone} size="sm" />
                <span>{isZh ? "抢购第 09 期纸本" : "GRAB ISSUE #09"}</span>
                <ZneIcon icon={ArrowRight} size="xs" />
              </ZneButton>
              <ZneButton variant="acid" size="lg">
                <ZneIcon icon={Disc} size="sm" />
                <span>{isZh ? "翻看磁带发行表" : "BROWSE DISTRO"}</span>
              </ZneButton>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { val: "150", label: isZh ? "手编号印量" : "NUMBERED RUN" },
                { val: "32p", label: isZh ? "骑马钉页数" : "STAPLED PAGES" },
                { val: "$3", label: isZh ? "不溢价成本" : "AT-COST COVER" },
              ].map((stat) => (
                <div
                  key={stat.val}
                  style={{ backgroundColor: "var(--zne-bg-elevated)" }}
                  className="zne-hard-box min-w-0 p-3"
                >
                  <div className="zne-display text-2xl text-[var(--zne-magenta-text)]">
                    {stat.val}
                  </div>
                  <div className="zne-mono mt-0.5 text-[10px] font-bold text-[var(--zne-ink-muted)] uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Taped Flyer + Clippable Door Coupon */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <ZneTapedCard tapePosition="corners" tilt="right" className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <ZneBadge tone="cutout">COVER PLATE #09</ZneBadge>
                <span className="zne-mono text-xs font-bold text-[var(--zne-magenta-text)]">
                  COPY 042 / 150
                </span>
              </div>
              <ZneFlyerPlate
                variant="toner-jam"
                stamp={isZh ? "噪点影印社 · 封面底稿" : "STATIC #09 · MASTER XEROX"}
                edition="300 DPI"
              />
            </ZneTapedCard>

            <ZneCoupon
              code="STATIC-09-DOOR"
              label={isZh ? "剪刀虚线 · 现场抵扣券" : "SCISSOR STUB · $2 OFF DOOR"}
              clipped={couponClipped}
              onToggleClip={() => setCouponClipped((c) => !c)}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="zne-display text-lg uppercase">
                  {isZh ? "锅炉房地下室入场券" : "BOILER ROOM ENTRY STUB"}
                </span>
                <ZneBadge tone="magenta">- $2</ZneBadge>
              </div>
              <p className="zne-mono text-xs text-[var(--zne-ink-secondary)]">
                {couponClipped
                  ? isZh
                    ? "已剪下并收入你的发行袋！现场出示编码 STATIC-09-DOOR。"
                    : "Clipped to your pocket! Flash code STATIC-09-DOOR at the cellar stairs."
                  : isZh
                    ? "点击下方按钮沿虚线剪下，周五 22:00 前进场附赠限量贴纸。"
                    : "Clip along the dashed border before Friday 10PM for a free sticker sheet."}
              </p>
            </ZneCoupon>
          </div>
        </section>

        {/* Underground Gig Flyer Wall */}
        <section className="space-y-7">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2">
              <ZneRansomStrip tone="cutout" tilt="left" className="text-xl sm:text-2xl">
                {isZh ? "本月地下演出传单墙" : "BASEMENT GIG FLYER WALL"}
              </ZneRansomStrip>
              <p className="zne-mono text-xs font-bold text-[var(--zne-ink-muted)] uppercase">
                {isZh
                  ? "全年龄开放 · 严禁黄牛 · 胶带实贴"
                  : "ALL AGES · NO VIP · MASKING-TAPED LIVE"}
              </p>
            </div>
            <ZneBadge tone="acid">
              <ZneIcon icon={Zap} size="xs" />
              <span>{isZh ? "3 场即将开噪" : "3 UPCOMING NOISE NIGHTS"}</span>
            </ZneBadge>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {GIG_FLYERS.map((gig) => {
              const pinned = rsvpIds.includes(gig.id);
              return (
                <ZneTapedCard
                  key={gig.id}
                  tapePosition="corners"
                  tilt={gig.tilt}
                  className="flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="zne-mono inline-flex items-center gap-1 bg-[var(--zne-acid)] px-2 py-0.5 text-[11px] font-bold text-[var(--zne-on-acid)]">
                        <ZneIcon icon={Calendar} size="xs" />
                        <span>{gig.date}</span>
                      </span>
                      <span className="zne-mono text-xs font-bold text-[var(--zne-magenta-text)]">
                        {gig.door}
                      </span>
                    </div>

                    <ZneFlyerPlate variant={gig.plate} stamp={gig.lineup} />

                    <h3 className="zne-display text-xl leading-tight text-[var(--zne-ink)] uppercase">
                      {gig.title[locale]}
                    </h3>

                    <div className="zne-mono flex items-center gap-1.5 text-xs font-bold text-[var(--zne-ink-secondary)]">
                      <ZneIcon icon={MapPin} size="xs" />
                      <span>{gig.venue[locale]}</span>
                    </div>

                    <p className="zne-typewriter text-xs leading-relaxed text-[var(--zne-ink-secondary)]">
                      {gig.note[locale]}
                    </p>
                  </div>

                  <ZneButton
                    variant={pinned ? "acid" : "cutout"}
                    size="sm"
                    onClick={() => toggleRsvp(gig.id)}
                    className="w-full"
                  >
                    <ZneIcon icon={Scissors} size="xs" />
                    <span>
                      {pinned
                        ? isZh
                          ? "已撕角留存 ✓"
                          : "TORN & SAVED ✓"
                        : isZh
                          ? "撕下传单留存"
                          : "TEAR & SAVE FLYER"}
                    </span>
                  </ZneButton>
                </ZneTapedCard>
              );
            })}
          </div>
        </section>

        {/* Bottom DIY Manifesto Strip */}
        <footer
          style={{ backgroundColor: "var(--zne-bg-cutout)", color: "var(--zne-on-cutout)" }}
          className="zne-hard-box flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="min-w-0 space-y-1">
            <div className="zne-mono text-xs font-bold tracking-[0.14em] text-[var(--zne-acid)] uppercase">
              STATIC // ZINE #09 · ANTI-COPYRIGHT
            </div>
            <p className="zne-display text-xl uppercase sm:text-2xl">
              {isZh
                ? "欢迎任意翻印、剪裁与张贴——只要别卖高价。"
                : "PHOTOCOPY, STEAL, REMIX & DISTRIBUTE FREELY."}
            </p>
          </div>
          <ZneButton variant="magenta" className="shrink-0">
            {isZh ? "投稿第 10 期" : "SUBMIT TO #10"}
          </ZneButton>
        </footer>
      </main>
    </div>
  );
}
