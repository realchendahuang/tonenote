import * as React from "react";
import {
  ArrowRight,
  Award,
  Calendar,
  Check,
  Clock,
  Compass,
  Crown,
  KeyRound,
  MapPin,
  Sparkles,
  Wine,
} from "lucide-react";
import {
  DcoBadge,
  DcoButton,
  DcoDivider,
  DcoEmblem,
  DcoFrame,
  DcoIcon,
  DcoInput,
  DcoMark,
  DcoSunburst,
  type DcoEmblemKind,
  type DcoLocale,
} from "../primitives";

type WingId = "salon" | "horology" | "conservatory";

interface AtelierWing {
  id: WingId;
  emblem: DcoEmblemKind;
  eyebrow: { zh: string; en: string };
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  body: { zh: string; en: string };
  specs: { k: string; v: { zh: string; en: string } }[];
}

const WINGS: AtelierWing[] = [
  {
    id: "salon",
    emblem: "spire",
    eyebrow: { zh: "克莱斯勒大沙龙 · 42F", en: "THE GRAND SALON · 42ND FLOOR" },
    title: { zh: "祖母绿挑高穹顶套房", en: "Chrysler Emerald Crown Suites" },
    subtitle: { zh: "几何大理石廊柱 · 私人管家 24H", en: "Geometric Marble Colonnade · 24H Butler" },
    body: {
      zh: "承袭 1928 年巴黎装饰艺术大展的对称美学，每间套房均以深邃克莱斯勒祖母绿护墙板、手工拉丝黄铜门饰与整幅云石落地窗构筑静谧云端行宫。",
      en: "Modeled after the 1925 Paris Exposition's architectural symmetry, each residence pairs deep Chrysler Emerald paneling with hand-brushed brass moldings and panoramic limestone terraces.",
    },
    specs: [
      { k: "1928", v: { zh: "始创年份", en: "ESTABLISHED" } },
      { k: "18 SUITES", v: { zh: "限量私密套房", en: "PRIVATE SUITES" } },
      { k: "42ND FL", v: { zh: "天际观景穹顶", en: "CROWN LEVEL" } },
    ],
  },
  {
    id: "horology",
    emblem: "tourbillon",
    eyebrow: { zh: "高级制表工坊 · CAL. 28-A", en: "HAUTE HORLOGERIE · CAL. 28-A" },
    title: { zh: "手工玑镂陀飞轮沙龙", en: "Bespoke Guilloché Timepieces" },
    subtitle: { zh: "日内瓦条纹夹板 · 72 小时动储", en: "Hand-Turned Dial · 72H Power Reserve" },
    body: {
      zh: "由三位独立制表大师驻馆主理，在自然天窗下为藏家一对一镌刻放射日光纹金质表盘，每年仅限交付二十四枚独立编号机械时计。",
      en: "Led by three master watchmakers in residence, each collector's sunburst dial is hand-engraved on an antique rose-engine lathe — strictly limited to 24 numbered pieces per year.",
    },
    specs: [
      { k: "CAL. 28-A", v: { zh: "自产手动机芯", en: "IN-HOUSE CALIBER" } },
      { k: "24 / YR", v: { zh: "年度限量编号", en: "ANNUAL EDITION" } },
      { k: "18K GOLD", v: { zh: "香槟金手工雕盘", en: "SUNBURST DIAL" } },
    ],
  },
  {
    id: "conservatory",
    emblem: "fan-arch",
    eyebrow: { zh: "午夜香槟酒廊 · SALON D'OR", en: "MIDNIGHT CONSERVATORY · SALON D'OR" },
    title: { zh: "鎏金拱廊与年份爵士夜", en: "Gilded Arch & Vintage Jazz Lounge" },
    subtitle: { zh: "1920s 经典调酒 · 黑胶四重奏", en: "1920s Archive Cocktails · Quartet" },
    body: {
      zh: "夜幕降临，三层阶梯式黄铜拱门内点亮琥珀壁灯。侍酒师以罕见老年份香槟与复古金酒调制招牌「克莱斯勒日出」，佐以每晚九点的原声爵士四重奏。",
      en: "At dusk, amber sconces illuminate stepped brass arches as sommeliers pour vintage champagne and archive cocktails to the unhurried cadence of a live acoustic quartet.",
    },
    specs: [
      { k: "21:00", v: { zh: "每晚爵士开场", en: "LIVE QUARTET" } },
      { k: "1928–1996", v: { zh: "酒窖年份典藏", en: "CELLAR ARCHIVE" } },
      { k: "32 SEATS", v: { zh: "仅限会员席位", en: "MEMBERS ONLY" } },
    ],
  },
];

export default function ArtDecoLandingExample({
  locale = "zh",
}: {
  locale?: DcoLocale;
}) {
  const isZh = locale === "zh";

  const [activeWing, setActiveWing] = React.useState<WingId>("salon");
  const [inviteEmail, setInviteEmail] = React.useState("");
  const [inviteSent, setInviteSent] = React.useState(false);

  const currentWing = WINGS.find((w) => w.id === activeWing) ?? WINGS[0];

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setInviteSent(true);
  };

  return (
    <div className="dco-canvas min-h-screen w-full min-w-0 overflow-x-hidden">
      {/* Symmetrical Top Marquee Navigation */}
      <header className="border-b border-[var(--dco-border)] bg-[var(--dco-surface)]/95 px-4 py-3.5 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <DcoMark className="h-9 w-9" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--dco-font-display)" }}
                className="truncate text-sm font-semibold tracking-[0.18em] uppercase sm:text-base"
              >
                MAISON AURELIA
              </div>
              <div className="dco-meta text-[9px] font-semibold text-[var(--dco-gold-ink)]">
                {isZh ? "大饭店 · 高级制表沙龙 · 1928" : "GRAND HOTEL & HOROLOGY · 1928"}
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {(
              [
                { id: "salon", zh: "克莱斯勒套房", en: "Grand Salon" },
                { id: "horology", zh: "制表工坊", en: "Horology" },
                { id: "conservatory", zh: "香槟酒廊", en: "Conservatory" },
              ] as const
            ).map((nav) => (
              <DcoButton
                key={nav.id}
                size="sm"
                variant="ghost"
                active={activeWing === nav.id}
                onClick={() => setActiveWing(nav.id)}
              >
                {isZh ? nav.zh : nav.en}
              </DcoButton>
            ))}
          </nav>

          <DcoButton
            size="sm"
            variant="foil"
            onClick={() => setInviteSent(true)}
          >
            <DcoIcon icon={inviteSent ? Check : KeyRound} size="xs" />
            {inviteSent
              ? isZh
                ? "席位已登记"
                : "REGISTERED"
              : isZh
                ? "预约私享鉴赏"
                : "PRIVATE VISIT"}
          </DcoButton>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 lg:px-10">
        {/* MONUMENTAL SYMMETRICAL SUNBURST HERO */}
        <DcoFrame
          variant="stepped"
          surface="emerald"
          sunburst
          className="text-center"
        >
          <div className="mx-auto max-w-3xl space-y-6 py-6 sm:py-10">
            <div className="flex flex-col items-center gap-3">
              <DcoEmblem kind="sunburst" className="h-14 w-14" />
              <div className="flex flex-wrap items-center justify-center gap-2">
                <DcoBadge tone="foil">EST. PARIS · 1928</DcoBadge>
                <DcoBadge tone="emerald">
                  {isZh ? "克莱斯勒祖母绿 · 奢华几何" : "CHRYSLER EMERALD & CHAMPAGNE GOLD"}
                </DcoBadge>
              </div>
            </div>

            <h1
              style={{ fontFamily: "var(--dco-font-display)" }}
              className="text-3xl leading-[1.16] font-semibold tracking-[0.07em] text-[var(--dco-on-emerald)] sm:text-5xl lg:text-6xl"
            >
              {isZh ? (
                <>
                  鎏金纪元的对称秩序，
                  <br />
                  <span className="text-[var(--dco-on-emerald-gold-hi)]">献给时间的收藏家。</span>
                </>
              ) : (
                <>
                  TIMELESS GEOMETRY.
                  <br />
                  <span className="text-[var(--dco-on-emerald-gold-hi)]">GILDED PRECISION.</span>
                </>
              )}
            </h1>

            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--dco-on-emerald-muted)] sm:text-base">
              {isZh
                ? "奥瑞利亚大饭店与高级制表沙龙将 1920 年代装饰艺术建筑比例注入当代待客之道——在克莱斯勒祖母绿穹顶之下，静享手工机械时计、私人礼宾套房与年份香槟之夜。"
                : "Maison Aurelia unites 1920s architectural grandeur with contemporary horology—offering private emerald suites, hand-engraved rose-engine timepieces, and an intimate champagne conservatory."}
            </p>

            <div className="mx-auto max-w-md">
              <DcoDivider
                tone="emerald"
                label={isZh ? "鎏金切角礼遇" : "BY PRIVATE APPOINTMENT"}
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
              <DcoButton
                size="lg"
                variant="foil"
                onClick={() => setActiveWing("horology")}
              >
                <DcoIcon icon={Crown} size="sm" />
                {isZh ? "探索高级制表沙龙" : "EXPLORE THE ATELIER"}
                <DcoIcon icon={ArrowRight} size="sm" />
              </DcoButton>
              <DcoButton
                size="lg"
                variant="emerald"
                onClick={() => setActiveWing("conservatory")}
              >
                <DcoIcon icon={Wine} size="sm" />
                {isZh ? "预订午夜爵士席位" : "BOOK CONSERVATORY"}
              </DcoButton>
            </div>
          </div>
        </DcoFrame>

        {/* INTERACTIVE 3-WING ATELIER SHOWCASE WITH STATELY CURTAIN REVEAL */}
        <section className="space-y-6">
          <div className="space-y-3 text-center">
            <div className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
              ◆ {isZh ? "三大私享殿堂" : "THE THREE WINGS OF MAISON AURELIA"} ◆
            </div>
            <h2
              style={{ fontFamily: "var(--dco-font-display)" }}
              className="text-2xl font-semibold tracking-[0.06em] sm:text-3xl"
            >
              {isZh ? "择一处殿堂，开启今夜礼遇" : "SELECT A SALON EXPERIENCE"}
            </h2>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {WINGS.map((w) => (
                <DcoButton
                  key={w.id}
                  size="sm"
                  variant={activeWing === w.id ? "foil" : "outline"}
                  active={activeWing === w.id}
                  onClick={() => setActiveWing(w.id)}
                >
                  {w.title[locale]}
                </DcoButton>
              ))}
            </div>
          </div>

          <DcoFrame variant="chamfered" surface="velvet" sunburst>
            <div
              key={currentWing.id}
              className="dco-curtain-enter grid items-center gap-7 lg:grid-cols-12"
            >
              {/* Left Narrative */}
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <div className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                  ◆ {currentWing.eyebrow[locale]}
                </div>
                <h3
                  style={{ fontFamily: "var(--dco-font-display)" }}
                  className="text-2xl font-semibold tracking-[0.05em] sm:text-3xl"
                >
                  {currentWing.title[locale]}
                </h3>
                <div className="dco-meta text-[10px] text-[var(--dco-ink-muted)]">
                  {currentWing.subtitle[locale]}
                </div>
                <p className="text-sm leading-[1.75] text-[var(--dco-ink-secondary)]">
                  {currentWing.body[locale]}
                </p>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  {currentWing.specs.map((sp) => (
                    <div
                      key={sp.k}
                      className="min-w-0 border border-[var(--dco-border-subtle)] bg-[var(--dco-surface-alt)] p-3 text-center"
                    >
                      <div
                        style={{ fontFamily: "var(--dco-font-mono)" }}
                        className="truncate text-xs font-semibold text-[var(--dco-gold-ink)] sm:text-sm"
                      >
                        {sp.k}
                      </div>
                      <div className="mt-1 truncate text-[10px] font-medium text-[var(--dco-ink-muted)]">
                        {sp.v[locale]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Ornamental Architectural Crest Card */}
              <div className="min-w-0 lg:col-span-5">
                <div className="dco-emerald-panel dco-fan-lattice relative flex flex-col items-center justify-center gap-4 overflow-hidden border border-[var(--dco-on-emerald-gold)] px-6 py-8 text-center">
                  <DcoSunburst variant="center" intensity={0.85} />
                  <DcoEmblem kind={currentWing.emblem} className="relative z-10 h-16 w-16" />
                  <div className="relative z-10 space-y-1.5">
                    <div className="dco-meta text-[10px] text-[var(--dco-on-emerald-gold-ink)]">
                      {currentWing.eyebrow[locale]}
                    </div>
                    <div
                      style={{ fontFamily: "var(--dco-font-display)" }}
                      className="text-lg font-semibold tracking-widest"
                    >
                      {isZh ? "会员专属礼宾通道" : "PRIVATE CONCIERGE ACCESS"}
                    </div>
                  </div>
                  <DcoButton
                    size="sm"
                    variant="foil"
                    className="relative z-10"
                    onClick={() => setInviteSent(true)}
                  >
                    <DcoIcon icon={Calendar} size="xs" />
                    {isZh ? "安排私人导览" : "SCHEDULE VIEWING"}
                  </DcoButton>
                </div>
              </div>
            </div>
          </DcoFrame>
        </section>

        {/* TRIPLE STEPPED ARCHITECTURAL PILLARS */}
        <section className="grid gap-5 md:grid-cols-3">
          {[
            {
              emblem: "diamond-crest" as DcoEmblemKind,
              icon: Compass,
              title: isZh ? "绝对中轴对称" : "Bilateral Symmetry",
              meta: "1925 PROPORTION",
              desc: isZh
                ? "每一道双线折角与阶梯冠饰均以精密几何比例推演，令界面如经典建筑立面般沉稳恒久。"
                : "Double-line stepped brackets and centered marquee rhythms establish unmistakable architectural calm.",
            },
            {
              emblem: "tourbillon" as DcoEmblemKind,
              icon: Clock,
              title: isZh ? "百年制表玑镂" : "Horological Craft",
              meta: "CAL. 1928-A",
              desc: isZh
                ? "1.25px 精密几何图标与等宽表格序列号呼应日内瓦机芯刻纹，在细微处见真章。"
                : "1.25px hairline icons and tabular caliber numerals echo rose-engine dial engraving at every glance.",
            },
            {
              emblem: "salon-key" as DcoEmblemKind,
              icon: Award,
              title: isZh ? "私人沙龙金钥" : "Private Salon Key",
              meta: "BY INVITATION",
              desc: isZh
                ? "为尊贵藏家签发专属编号拉丝香槟金房卡，直通 42 层克莱斯勒观景露台与年份酒窖。"
                : "Numbered brushed-gold keycards unlock 42nd-floor terraces, private fittings, and cellar tastings.",
            },
          ].map((pillar) => (
            <DcoFrame key={pillar.meta} variant="arch" className="flex flex-col items-center text-center">
              <div className="space-y-3 pt-2">
                <div className="flex justify-center">
                  <DcoEmblem kind={pillar.emblem} className="h-12 w-12" />
                </div>
                <div className="dco-meta inline-flex items-center gap-1.5 text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                  <DcoIcon icon={pillar.icon} size="xs" />
                  {pillar.meta}
                </div>
                <h3
                  style={{ fontFamily: "var(--dco-font-display)" }}
                  className="text-lg font-semibold tracking-wide"
                >
                  {pillar.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--dco-ink-secondary)]">
                  {pillar.desc}
                </p>
              </div>
            </DcoFrame>
          ))}
        </section>

        {/* PRIVATE INVITATION LEDGER BAR */}
        <DcoFrame
          variant="stepped"
          surface="alt"
          eyebrow={isZh ? "索取秋季晚宴与沙龙邀请函" : "REQUEST AUTUMN GALA INVITATION"}
        >
          <form
            onSubmit={handleInvite}
            className="mx-auto flex max-w-2xl flex-col gap-3 sm:flex-row sm:items-end"
          >
            <div className="min-w-0 flex-1">
              <DcoInput
                type="email"
                label={isZh ? "私人礼宾联系邮箱" : "PRIVATE CORRESPONDENCE EMAIL"}
                value={inviteEmail}
                onChange={(e) => {
                  setInviteEmail(e.target.value);
                  setInviteSent(false);
                }}
                placeholder="collector@maison-aurelia.com"
              />
            </div>
            <DcoButton type="submit" variant="foil" size="md" className="shrink-0">
              <DcoIcon icon={inviteSent ? Check : Sparkles} size="xs" />
              {inviteSent
                ? isZh
                  ? "邀请函已备妥"
                  : "INVITATION QUEUED"
                : isZh
                  ? "呈递沙龙名帖"
                  : "REQUEST DOSSIER"}
            </DcoButton>
          </form>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[11px] text-[var(--dco-ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <DcoIcon icon={MapPin} size="xs" className="text-[var(--dco-gold-ink)]" />
              {isZh ? "14 Place Vendôme · 42F 观景穹顶" : "14 Place Vendôme · 42nd Crown"}
            </span>
            <span aria-hidden="true">◆</span>
            <span style={{ fontFamily: "var(--dco-font-mono)" }}>CONCIERGE · 24H</span>
          </div>
        </DcoFrame>
      </div>
    </div>
  );
}
