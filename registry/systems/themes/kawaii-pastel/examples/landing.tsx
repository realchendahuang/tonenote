import { Check, Gift, Heart, Package, Sparkles, Sticker, Wand2 } from "lucide-react";
import * as React from "react";
import {
  KWP_STICKERS,
  KwpBadge,
  KwpButton,
  KwpCard,
  KwpIcon,
  KwpMochiMark,
  KwpSparkleSvg,
  KwpStickerArt,
  type KwpFlavor,
  type KwpLocale,
  type KwpStickerId,
} from "../primitives";

interface StickerPackSpec {
  id: string;
  code: string;
  flavor: KwpFlavor;
  sticker: KwpStickerId;
  price: string;
  title: { zh: string; en: string };
  count: { zh: string; en: string };
  desc: { zh: string; en: string };
}

const SEASONAL_PACKS: StickerPackSpec[] = [
  {
    id: "p1",
    code: "PACK #01",
    flavor: "strawberry",
    sticker: "strawberry",
    price: "¥28",
    title: { zh: "草莓奶霜下午茶", en: "Strawberry Milk Tea" },
    count: { zh: "24 枚软胶贴纸", en: "24 Glossy Vinyl Stickers" },
    desc: {
      zh: "奶油泡芙、草莓圣代与手写元气气泡，点亮每天的心情扉页。",
      en: "Whipped parfaits, berry hearts, and upbeat doodle bubbles for daily diary headers.",
    },
  },
  {
    id: "p2",
    code: "PACK #02",
    flavor: "lavender",
    sticker: "cloud",
    price: "¥32",
    title: { zh: "薰衣草棉花云梦境", en: "Lavender Cloud Dream" },
    count: { zh: "28 枚珠光和纸贴", en: "28 Pearlescent Washi Sheets" },
    desc: {
      zh: "软绵绵的暮色云朵、晚安弯月与香薰蜡烛，陪你记录睡前灵感。",
      en: "Fluffy dusk clouds, sleepy moons, and dreamy stars crafted for night-owl journaling.",
    },
  },
  {
    id: "p3",
    code: "PACK #03",
    flavor: "mint",
    sticker: "melon",
    price: "¥26",
    title: { zh: "薄荷苏打汽水铺", en: "Mint Soda Fountain" },
    count: { zh: "22 枚清爽磨砂贴", en: "22 Matte Frost Stickers" },
    desc: {
      zh: "气泡冰块、清甜哈密瓜与轻盈打勾徽章，让待办清单变成甜品菜单。",
      en: "Fizzy ice cubes, melon slices, and cheerful habit checks that turn to-dos into treats.",
    },
  },
  {
    id: "p4",
    code: "PACK #04",
    flavor: "lemon",
    sticker: "boba",
    price: "¥30",
    title: { zh: "奶油柠檬波波社", en: "Butter Lemon Boba" },
    count: { zh: "26 枚闪粉烫金贴", en: "26 Sparkle Foil Stickers" },
    desc: {
      zh: "珍珠奶茶、黄油曲奇与四角闪光星，随时给朋友递上一张暖阳便利贴。",
      en: "Boba cups, butter cookies, and gold sparkle stars made for sunny stationery swaps.",
    },
  },
];

export default function KawaiiPastelLanding({ locale = "zh" }: { locale?: KwpLocale }) {
  const isZh = locale === "zh";
  const [heroStickers, setHeroStickers] = React.useState<KwpStickerId[]>([
    "strawberry",
    "star",
    "boba",
  ]);
  const [bagIds, setBagIds] = React.useState<string[]>(["p1"]);
  const [joinedClub, setJoinedClub] = React.useState(false);

  const toggleHeroSticker = (id: KwpStickerId) => {
    setHeroStickers((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev.slice(-3), id]
    );
  };

  const toggleBag = (id: string) => {
    setBagIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="kwp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] space-y-12 px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Candy Stationery Bar */}
        <header>
          <KwpCard
            flavor="cream"
            className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
          >
            <div className="flex min-w-0 items-center gap-3">
              <KwpMochiMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="kwp-display text-base font-bold text-[var(--kwp-ink)]">
                  {isZh ? "麻薯波普社 · MochiPop" : "MochiPop Studio"}
                </div>
                <div className="kwp-mono text-[10px] font-bold tracking-[0.08em] text-[var(--kwp-ink-muted)]">
                  {isZh
                    ? "原宿粉彩贴纸与多巴胺手账俱乐部"
                    : "HARAJUKU PASTEL STICKERS & MOOD JOURNAL"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <KwpBadge flavor="lemon" sparkle>
                {isZh ? `贴纸袋 ${bagIds.length} 份` : `BAG · ${bagIds.length} PACKS`}
              </KwpBadge>
              <KwpButton
                size="sm"
                variant={joinedClub ? "mint" : "pink"}
                onClick={() => setJoinedClub((v) => !v)}
              >
                <KwpIcon icon={joinedClub ? Check : Sparkles} size="xs" />
                <span>
                  {joinedClub
                    ? isZh
                      ? "已加入本月贴纸社"
                      : "Joined Club!"
                    : isZh
                      ? "加入手账俱乐部"
                      : "Join Sticker Club"}
                </span>
              </KwpButton>
            </div>
          </KwpCard>
        </header>

        {/* Hero Section: Playful Title + Interactive Sticker-Book Sampler */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <KwpBadge flavor="strawberry" sparkle>
                {isZh ? "ISSUE #080 · 草莓奶霜季" : "ISSUE #080 · STRAWBERRY MILK"}
              </KwpBadge>
              <KwpBadge flavor="lavender">{isZh ? "2.5px 暖可可描边" : "2.5PX COCOA INK"}</KwpBadge>
            </div>

            <h1 className="kwp-display text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.08] font-bold text-[var(--kwp-ink)]">
              {isZh
                ? "把每天的小确幸贴进软萌粉彩手账本"
                : "Stamp Every Cozy Mood Into Your Pastel Sticker Diary"}
            </h1>

            <p className="text-sm leading-relaxed font-semibold text-[var(--kwp-ink-secondary)]">
              {isZh
                ? "麻薯波普社以原宿文具美学打造多巴胺糖果手账体验：草莓奶霜、薰衣草奶油、薄荷苏打与奶油柠檬四味贴纸卡，每一次按压都带着软弹果冻回弹感。"
                : "MochiPop Studio turns daily notes into tactile Harajuku stationery — layering strawberry milk, lavender cream, mint soda, and butter lemon stickers with chunky jelly bounce."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <KwpButton variant="pink" onClick={() => toggleHeroSticker("ribbon")}>
                <KwpIcon icon={Wand2} size="xs" />
                <span>{isZh ? "贴上一枚蝴蝶结" : "Stamp a Candy Bow"}</span>
              </KwpButton>
              <KwpButton
                variant="lavender"
                onClick={() => setHeroStickers(["strawberry", "mochi", "star", "melon"])}
              >
                <KwpIcon icon={Sticker} size="xs" />
                <span>{isZh ? "换一套元气贴纸" : "Shuffle Sticker Set"}</span>
              </KwpButton>
            </div>
          </div>

          {/* Right: Interactive Live Sticker-Book Preview Card */}
          <div className="min-w-0 lg:col-span-6">
            <KwpCard flavor="cream" dotted className="relative">
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <KwpBadge flavor="mint">
                    {isZh ? "今日手账试贴页" : "LIVE STICKER SPREAD"}
                  </KwpBadge>
                  <span className="kwp-mono text-[11px] font-bold text-[var(--kwp-ink-muted)]">
                    2026.11.23
                  </span>
                </div>
                <KwpSparkleSvg className="h-6 w-6" twinkle />
              </div>

              {/* Stamped Stickers Showcase Area */}
              <div
                style={{
                  backgroundColor: "var(--kwp-strawberry)",
                  borderColor: "var(--kwp-border)",
                  borderWidth: "2.5px",
                  boxShadow: "var(--kwp-shadow-jelly-sm)",
                }}
                className="mb-4 rounded-2xl p-4"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="kwp-display text-sm font-bold text-[var(--kwp-ink)]">
                    {isZh ? "下午三点的草莓麻薯与珍珠奶茶" : "3 PM Strawberry Mochi & Boba Break"}
                  </span>
                  <KwpIcon
                    icon={Heart}
                    size="sm"
                    className="fill-[var(--kwp-pink)] text-[var(--kwp-border)]"
                  />
                </div>
                <p className="mb-4 text-xs font-semibold text-[var(--kwp-ink-secondary)]">
                  {isZh
                    ? "点击下方贴纸盒，自由给这张糖果手账卡更换最多 4 枚高甜贴纸印章！"
                    : "Tap stickers below to stamp up to 4 kawaii decals right onto this pastel spread!"}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {heroStickers.map((id) => (
                    <div
                      key={id}
                      style={{
                        backgroundColor: "var(--kwp-bg-surface)",
                        borderColor: "var(--kwp-border)",
                        borderWidth: "2px",
                        boxShadow: "0 3px 0 var(--kwp-shadow-color)",
                      }}
                      className="kwp-jelly-pop flex h-14 w-14 items-center justify-center rounded-2xl"
                    >
                      <KwpStickerArt kind={id} className="h-11 w-11" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Mini Sticker Picker */}
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {KWP_STICKERS.map((s) => {
                  const picked = heroStickers.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => toggleHeroSticker(s.id)}
                      aria-label={isZh ? s.label.zh : s.label.en}
                      style={{
                        backgroundColor: picked ? "var(--kwp-lemon)" : "var(--kwp-bg-surface)",
                        borderColor: "var(--kwp-border)",
                        borderWidth: "2px",
                        boxShadow: picked
                          ? "var(--kwp-shadow-jelly-press)"
                          : "0 2.5px 0 var(--kwp-shadow-color)",
                      }}
                      className="kwp-transition flex cursor-pointer items-center justify-center rounded-xl p-1.5 focus-visible:outline-2 focus-visible:outline-[var(--kwp-pink)]"
                    >
                      <KwpStickerArt kind={s.id} className="h-8 w-8" />
                    </button>
                  );
                })}
              </div>
            </KwpCard>
          </div>
        </section>

        {/* 4 Seasonal Pastel Sticker Packs */}
        <section>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="kwp-mono text-xs font-bold tracking-[0.1em] uppercase text-[var(--kwp-pink-text)]">
                {isZh ? "SEASONAL DROPS · 四味粉彩贴纸包" : "SEASONAL DROPS · FOUR PASTEL PACKS"}
              </div>
              <h2 className="kwp-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh ? "挑选你的今日多巴胺糖果口味" : "Pick Your Daily Dopamine Candy Flavor"}
              </h2>
            </div>
            <KwpBadge flavor="lavender" sparkle>
              {isZh ? "全套含防水亮膜" : "WATERPROOF VINYL"}
            </KwpBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SEASONAL_PACKS.map((pack) => {
              const inBag = bagIds.includes(pack.id);
              return (
                <KwpCard
                  key={pack.id}
                  flavor={pack.flavor}
                  className="flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <KwpBadge flavor="cream">{pack.code}</KwpBadge>
                      <span className="kwp-mono text-sm font-bold text-[var(--kwp-ink)]">
                        {pack.price}
                      </span>
                    </div>

                    <div
                      style={{
                        backgroundColor: "var(--kwp-bg-surface)",
                        borderColor: "var(--kwp-border)",
                        borderWidth: "2px",
                        boxShadow: "0 3px 0 var(--kwp-shadow-color)",
                      }}
                      className="mb-3 flex h-24 items-center justify-center rounded-2xl"
                    >
                      <KwpStickerArt kind={pack.sticker} className="h-16 w-16" />
                    </div>

                    <h3 className="kwp-display text-base font-bold">
                      {isZh ? pack.title.zh : pack.title.en}
                    </h3>
                    <div className="kwp-mono mt-0.5 text-[11px] font-bold text-[var(--kwp-ink-muted)]">
                      {isZh ? pack.count.zh : pack.count.en}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed font-semibold text-[var(--kwp-ink-secondary)]">
                      {isZh ? pack.desc.zh : pack.desc.en}
                    </p>
                  </div>

                  <KwpButton
                    size="sm"
                    variant={inBag ? "cream" : "pink"}
                    onClick={() => toggleBag(pack.id)}
                    className="w-full"
                  >
                    <KwpIcon icon={inBag ? Check : Gift} size="xs" />
                    <span>
                      {inBag
                        ? isZh
                          ? "已放进贴纸袋"
                          : "In Your Bag"
                        : isZh
                          ? "装进贴纸袋"
                          : "Add to Bag"}
                    </span>
                  </KwpButton>
                </KwpCard>
              );
            })}
          </div>
        </section>

        {/* Monthly Stationery Club Banner */}
        <KwpCard
          flavor="lemon"
          className="flex flex-col justify-between gap-5 md:flex-row md:items-center"
        >
          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <KwpBadge flavor="strawberry" sparkle>
                {isZh ? "每月信箱盲盒" : "MONTHLY MAILBOX CLUB"}
              </KwpBadge>
              <span className="kwp-mono text-xs font-bold text-[var(--kwp-ink-muted)]">
                ¥39 / MO
              </span>
            </div>
            <h2 className="kwp-display text-2xl font-bold">
              {isZh
                ? "麻薯月度手账信封：4 卷贴纸 + 甜度明信片"
                : "Monthly Mochi Envelope: 4 Sticker Sheets + Postcards"}
            </h2>
            <p className="max-w-2xl text-xs leading-relaxed font-semibold text-[var(--kwp-ink-secondary)]">
              {isZh
                ? "每月 15 日从原宿虚拟文具屋寄出，包含限定闪光星和纸贴纸、双面波点信笺与俱乐部手账打卡日历。"
                : "Mailed on the 15th of every month with limited foil sparkle washi sheets, polka-dot letter paper, and a pastel habit tracker."}
            </p>
          </div>

          <div className="shrink-0">
            <KwpButton
              variant={joinedClub ? "mint" : "violet"}
              onClick={() => setJoinedClub((v) => !v)}
            >
              <KwpIcon icon={joinedClub ? Check : Package} size="xs" />
              <span>
                {joinedClub
                  ? isZh
                    ? "已预约 12 月信封"
                    : "Reserved Dec Envelope"
                  : isZh
                    ? "订阅月度贴纸信封"
                    : "Subscribe Monthly Box"}
              </span>
            </KwpButton>
          </div>
        </KwpCard>
      </div>
    </div>
  );
}
