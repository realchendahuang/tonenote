import {
  ArrowRight,
  Calendar,
  Check,
  Compass,
  Feather,
  Flower2,
  MapPin,
  Sparkles,
  Stamp,
} from "lucide-react";
import * as React from "react";
import {
  NvuBadge,
  NvuBotanicalEmblem,
  NvuButton,
  NvuIcon,
  NvuLithoSpecimen,
  NvuTabs,
  NvuWhiplashDivider,
  NvuWhiplashFrame,
  type NvuFrameArchStyle,
  type NvuLithoMotif,
  type NvuLocale,
} from "../primitives";

interface SeasonPlate {
  id: NvuLithoMotif;
  frameStyle: NvuFrameArchStyle;
  editionCode: string;
  season: { zh: string; en: string };
  title: { zh: string; en: string };
  frenchTitle: string;
  paper: string;
  editionSize: string;
  pigments: { zh: string; en: string };
  story: { zh: string; en: string };
}

const SEASON_PLATES: SeasonPlate[] = [
  {
    id: "iris-dawn",
    frameStyle: "mucha-halo",
    editionCode: "PL. I · PRINTEMPS",
    season: { zh: "春 · 晨曦鸢尾", en: "Spring · Iris of Dawn" },
    title: { zh: "晨曦鸢尾与金环拱廊", en: "Iris of Dawn & Gilded Halo" },
    frenchTitle: "L’Iris de l’Aurore",
    paper: "300g Ivory Rag · 42 × 68 cm",
    editionSize: "14 / 60",
    pigments: { zh: "鼠尾草绿 · 古赭金 · 威尼斯赤陶", en: "Sage · Antique Ochre · Terracotta" },
    story: {
      zh: "四块巴伐利亚石灰岩套印而成，以流淌的鞭梢藤蔓包裹圆环日轮，还原 1898 年巴黎春季植物博览会海报气韵。",
      en: "Pulled across four Bavarian limestone plates, weaving sinuous whiplash iris stems around a luminous ochre halo in the spirit of 1898 Paris expositions.",
    },
  },
  {
    id: "lily-halo",
    frameStyle: "guimard-arch",
    editionCode: "PL. II · ÉTÉ",
    season: { zh: "夏 · 铁艺百合", en: "Summer · Ironwork Lily" },
    title: { zh: "盛夏温室百合与铁艺拱门", en: "Conservatory Lily & Cast-Iron Arch" },
    frenchTitle: "Le Lys du Jardin d’Hiver",
    paper: "300g Warm Vellum · 42 × 68 cm",
    editionSize: "27 / 60",
    pigments: { zh: "鼠尾草绿 · 古赭金 · 铁胆棕墨", en: "Sage · Burnished Ochre · Sepia Ink" },
    story: {
      zh: "灵感取自巴黎新艺术铁艺花棚穹顶，流畅的对称叶脉承托金赭百合花冠，边缘以手工金粉压印收边。",
      en: "Inspired by Parisian wrought-iron glasshouse arches, suspending gilded summer lilies inside supple symmetrical fronds with hand-burnished gilt trim.",
    },
  },
  {
    id: "wisteria-arch",
    frameStyle: "secession-vine",
    editionCode: "PL. III · CRÉPUSCULE",
    season: { zh: "暮 · 紫藤花廊", en: "Twilight · Wisteria Bower" },
    title: { zh: "暮色紫藤与孔雀石绿垂蔓", en: "Twilight Wisteria & Peacock Vine" },
    frenchTitle: "Glycine du Soir",
    paper: "280g Cotton Folio · 38 × 60 cm",
    editionSize: "19 / 45",
    pigments: { zh: "孔雀铜绿 · 鼠尾草绿 · 赤陶点彩", en: "Peacock Verdigris · Sage · Terracotta" },
    story: {
      zh: "垂落如帘的紫藤花穗与维也纳分离派卷草边框交织，在暖象牙纸基上呈现静谧的黄昏植物温室氛围。",
      en: "Cascading wisteria clusters suspended from organic vine rails, pairing peacock verdigris ink with warm vellum highlights for quiet evening poise.",
    },
  },
  {
    id: "poppy-vine",
    frameStyle: "mucha-halo",
    editionCode: "PL. IV · AUTOMNE",
    season: { zh: "秋 · 赤陶虞美人", en: "Autumn · Terracotta Poppy" },
    title: { zh: "秋藤虞美人与古铜印记", en: "Autumn Poppy & Burnished Vine" },
    frenchTitle: "Pavot d’Automne",
    paper: "300g Ivory Rag · 42 × 68 cm",
    editionSize: "09 / 50",
    pigments: {
      zh: "威尼斯赤陶 · 鼠尾草绿 · 24K 金箔",
      en: "Venetian Terracotta · Sage · Gold Leaf",
    },
    story: {
      zh: "饱满的威尼斯赤陶花瓣与盘绕的秋日蔓茎相映，经手工压印凹凸纹路，为藏家秋季沙龙特供版次。",
      en: "Rich Venetian terracotta blossoms poised along curling autumn tendrils, finished with blind-debossed rag borders for the autumn salon release.",
    },
  },
];

const CRAFT_STEPS = [
  {
    num: "I",
    icon: Feather,
    title: { zh: "石版绘稿与鞭梢勾线", en: "Limestone Drawing & Whiplash Line" },
    desc: {
      zh: "版画师以油脂炭笔在细磨石灰岩上直接勾勒 S 形植物藤蔓与人物光环，保留笔锋呼吸感。",
      en: "Master draughtsmen draw flowing botanical S-curves directly onto honed Bavarian limestone using grease crayons.",
    },
  },
  {
    num: "II",
    icon: Compass,
    title: { zh: "四色矿石油墨分版套印", en: "Four-Stone Mineral Pigment Pressing" },
    desc: {
      zh: "鼠尾草绿、古赭金、威尼斯赤陶与铁胆棕墨分四块石版逐层压印，呈现温润低饱和层叠质感。",
      en: "Sage green, antique ochre, Venetian terracotta, and sepia iron-gall stones are inked and registered sheet by sheet.",
    },
  },
  {
    num: "III",
    icon: Sparkles,
    title: { zh: "手工烫金与铅笔签号", en: "Hand-Burnished Gilt & Numbering" },
    desc: {
      zh: "每幅印样经自然阴干后逐张扫金点缀星点，并由馆主于棉纸下缘亲笔签注限量版次。",
      en: "Each cotton rag impression is hand-dusted with antique gold highlights and pencil-numbered by the studio master.",
    },
  },
];

const SALON_VISITS = [
  {
    id: "salon-sat",
    code: "SALON I · SAT 15:00",
    title: { zh: "四季植物石版画特展导览", en: "Four Seasons Botanical Lithograph Tour" },
    detail: {
      zh: "近距离观摩 1898 复刻石版母版与手压滚筒印机演示（限 12 位藏家）",
      en: "Close inspection of carved limestone plates and hand-cranked flat-bed press pulling (12 seats).",
    },
  },
  {
    id: "salon-sun",
    code: "SALON II · SUN 14:30",
    title: { zh: "羊皮纸烫金与藏书票印制沙龙", en: "Vellum Gilding & Ex Libris Salon" },
    detail: {
      zh: "在花韵工坊亲手压印个人花卉藤蔓藏书票，附赠手工棉纸礼袋",
      en: "Pull your own botanical whiplash Ex Libris bookplate on 300g cotton rag with gilt wax seal.",
    },
  },
];

export default function ArtNouveauLanding({ locale = "zh" }: { locale?: NvuLocale }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState<NvuLithoMotif>("iris-dawn");
  const [reservedIds, setReservedIds] = React.useState<string[]>(["salon-sat"]);
  const [folioRequested, setFolioRequested] = React.useState(false);

  const activePlate = SEASON_PLATES.find((p) => p.id === selectedId) ?? SEASON_PLATES[0];

  const toggleSalon = (id: string) => {
    setReservedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="nvu-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-8 sm:py-12">
        {/* ================================================================
         * 1. Atelier Floréal Salon Masthead
         * ================================================================ */}
        <header className="mb-10">
          <div
            style={{
              backgroundColor: "var(--nvu-bg-elevated)",
              borderColor: "var(--nvu-rule-strong)",
              boxShadow: "var(--nvu-shadow-card)",
            }}
            className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border px-4 py-3 sm:px-6"
          >
            <div className="flex min-w-0 items-center gap-3">
              <NvuBotanicalEmblem className="h-9 w-9 shrink-0 text-[var(--nvu-ink)]" />
              <div className="min-w-0">
                <div className="nvu-engraved text-xs font-bold text-[var(--nvu-ink)] sm:text-sm">
                  {isZh ? "ATELIER FLORÉAL · 花韵版画馆" : "ATELIER FLORÉAL"}
                </div>
                <div className="nvu-mono truncate text-[10px] text-[var(--nvu-ink-muted)]">
                  {isZh
                    ? "美好年代石版画与植物花卉印艺工坊 · RUE DE L’ODÉON"
                    : "BELLE ÉPOQUE BOTANICAL LITHOGRAPHY · RUE DE L’ODÉON"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <NvuBadge tone="ochre">
                <NvuIcon icon={Calendar} size="xs" />
                <span>{isZh ? "春季联展进行中" : "SPRING EXHIBITION OPEN"}</span>
              </NvuBadge>
              <NvuBadge tone="vellum">
                <NvuIcon icon={MapPin} size="xs" />
                <span>PARIS · SALON IV</span>
              </NvuBadge>
            </div>
          </div>

          {/* ================================================================
           * 2. Organic Whiplash Arch Hero Exhibition Frame
           * ================================================================ */}
          <NvuWhiplashFrame
            variant="arch"
            accent="ochre"
            eyebrow={
              isZh
                ? "EXPOSITION DES QUATRE SAISONS · 四季植物石版画年度特展"
                : "EXPOSITION DES QUATRE SAISONS · ANNUAL LITHOGRAPH SHOWCASE"
            }
            footerNote={`${activePlate.editionCode} · ${activePlate.paper}`}
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="min-w-0 space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <NvuBadge tone="sage">
                    <NvuIcon icon={Flower2} size="xs" />
                    <span>{isZh ? activePlate.season.zh : activePlate.season.en}</span>
                  </NvuBadge>
                  <NvuBadge tone="terracotta">
                    <span>
                      {isZh
                        ? `限量 ${activePlate.editionSize}`
                        : `EDITION ${activePlate.editionSize}`}
                    </span>
                  </NvuBadge>
                </div>

                <h1 className="nvu-display text-[clamp(2.15rem,5vw,3.65rem)] leading-[1.04] font-semibold text-[var(--nvu-ink)]">
                  {isZh ? (
                    <>
                      让自然藤蔓在暖象牙纸上
                      <span className="italic text-[var(--nvu-ochre-text)]"> 缓缓舒展</span>
                    </>
                  ) : (
                    <>
                      Where Botanical Lines Unfurl on{" "}
                      <span className="italic text-[var(--nvu-ochre-text)]">Warm Vellum</span>
                    </>
                  )}
                </h1>

                <p className="max-w-xl text-sm leading-relaxed text-[var(--nvu-ink-secondary)] sm:text-base">
                  {isZh
                    ? "花韵版画馆承袭美好年代巴黎石版印刷传统，以石灰岩手工分色、鼠尾草与赤陶天然矿物颜料，将鸢尾、百合与紫藤定格为可传世的拱形版画。"
                    : "Atelier Floréal revives late-19th-century Parisian stone lithography — pressing muted sage, antique ochre, and Venetian terracotta onto heavyweight ivory rag paper inside hand-drawn whiplash arches."}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <NvuButton variant="sage" size="lg" onClick={() => setFolioRequested((v) => !v)}>
                    <NvuIcon icon={folioRequested ? Check : Stamp} size="sm" />
                    <span>
                      {folioRequested
                        ? isZh
                          ? "已登记画册寄送名单"
                          : "Exhibition Folio Reserved"
                        : isZh
                          ? "索取春季展览画册"
                          : "Request Spring Folio"}
                    </span>
                  </NvuButton>
                  <NvuButton
                    variant="vellum"
                    size="lg"
                    onClick={() => {
                      const idx = SEASON_PLATES.findIndex((p) => p.id === selectedId);
                      const next = SEASON_PLATES[(idx + 1) % SEASON_PLATES.length];
                      if (next) setSelectedId(next.id);
                    }}
                  >
                    <span>{isZh ? "切换下一幅季候版画" : "Next Seasonal Plate"}</span>
                    <NvuIcon icon={ArrowRight} size="sm" />
                  </NvuButton>
                </div>

                {/* Active Plate Quick Notes */}
                <div
                  style={{
                    backgroundColor: "var(--nvu-bg-surface)",
                    borderColor: "var(--nvu-rule)",
                  }}
                  className="rounded-[14px] border p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="nvu-display text-lg font-semibold italic text-[var(--nvu-ink)]">
                      {activePlate.frenchTitle}
                    </div>
                    <span className="nvu-mono text-[11px] text-[var(--nvu-sage-text)]">
                      {isZh ? activePlate.pigments.zh : activePlate.pigments.en}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--nvu-ink-secondary)]">
                    {isZh ? activePlate.story.zh : activePlate.story.en}
                  </p>
                </div>
              </div>

              {/* Right Column: Live Featured Lithograph Poster */}
              <div className="min-w-0 lg:col-span-5">
                <div className="mx-auto max-w-[330px]">
                  <NvuLithoSpecimen
                    motif={activePlate.id}
                    frameStyle={activePlate.frameStyle}
                    editionCode={activePlate.editionCode}
                    title={isZh ? activePlate.title.zh : activePlate.title.en}
                    className="nvu-vine-unfurl"
                  />
                  <div className="mt-3 flex justify-center">
                    <NvuTabs
                      ariaLabel={isZh ? "切换季候展品" : "Select seasonal exhibit"}
                      value={selectedId}
                      onChange={setSelectedId}
                      options={[
                        { value: "iris-dawn", label: isZh ? "春·鸢尾" : "Iris" },
                        { value: "lily-halo", label: isZh ? "夏·百合" : "Lily" },
                        { value: "wisteria-arch", label: isZh ? "暮·紫藤" : "Wisteria" },
                        { value: "poppy-vine", label: isZh ? "秋·虞美人" : "Poppy" },
                      ]}
                    />
                  </div>
                </div>
              </div>
            </div>
          </NvuWhiplashFrame>
        </header>

        {/* ================================================================
         * 3. Four Seasons Botanical Plate Gallery
         * ================================================================ */}
        <section className="mb-12">
          <NvuWhiplashDivider
            label={
              isZh
                ? "四季石版画联展 · LES QUATRE SAISONS"
                : "LES QUATRE SAISONS · EXHIBITION PLATES"
            }
            className="mb-6"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SEASON_PLATES.map((plate) => {
              const active = plate.id === selectedId;
              return (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => setSelectedId(plate.id)}
                  style={{
                    backgroundColor: active ? "var(--nvu-bg-elevated)" : "var(--nvu-bg-surface)",
                    borderColor: active ? "var(--nvu-ochre)" : "var(--nvu-rule)",
                    boxShadow: active ? "var(--nvu-shadow-card)" : "none",
                  }}
                  className="nvu-transition group flex min-w-0 cursor-pointer flex-col rounded-[18px] border p-4 text-left hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nvu-ochre)]"
                >
                  <NvuLithoSpecimen
                    motif={plate.id}
                    frameStyle={plate.frameStyle}
                    editionCode={plate.editionCode}
                    className="mb-3"
                  />
                  <div className="nvu-engraved text-[10px] font-semibold text-[var(--nvu-ochre-text)]">
                    {isZh ? plate.season.zh : plate.season.en}
                  </div>
                  <div className="nvu-display mt-1 text-lg leading-snug font-semibold text-[var(--nvu-ink)]">
                    {isZh ? plate.title.zh : plate.title.en}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 pt-1">
                    <span className="nvu-mono text-[10px] text-[var(--nvu-ink-muted)]">
                      {plate.editionSize}
                    </span>
                    <span className="text-[11px] font-medium text-[var(--nvu-sage-text)]">
                      {active
                        ? isZh
                          ? "正在展陈"
                          : "Featured"
                        : isZh
                          ? "检视画幅 →"
                          : "Inspect →"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ================================================================
         * 4. Craftsmanship Chronicle & Private Salon Reservations
         * ================================================================ */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <NvuWhiplashFrame
              variant="cartouche"
              accent="sage"
              eyebrow={isZh ? "石版印艺三步 · ATELIER METHOD" : "LITHOGRAPHIC CRAFT · THREE PASSES"}
              className="h-full"
            >
              <div className="space-y-4">
                {CRAFT_STEPS.map((step) => (
                  <div
                    key={step.num}
                    style={{
                      borderColor: "var(--nvu-rule-faint)",
                      backgroundColor: "var(--nvu-bg-surface)",
                    }}
                    className="flex min-w-0 items-start gap-3.5 rounded-[14px] border p-4"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--nvu-ochre-soft)",
                        borderColor: "var(--nvu-ochre)",
                        color: "var(--nvu-ochre-text)",
                      }}
                      className="nvu-engraved flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-bold"
                    >
                      {step.num}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <NvuIcon
                          icon={step.icon}
                          size="xs"
                          className="text-[var(--nvu-sage-text)]"
                        />
                        <h3 className="nvu-display text-lg font-semibold text-[var(--nvu-ink)]">
                          {isZh ? step.title.zh : step.title.en}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--nvu-ink-secondary)]">
                        {isZh ? step.desc.zh : step.desc.en}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </NvuWhiplashFrame>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <NvuWhiplashFrame
              variant="conservatory"
              accent="terracotta"
              eyebrow={isZh ? "藏家周末沙龙 · SALON RSVP" : "WEEKEND COLLECTOR SALON"}
              className="h-full"
            >
              <div className="space-y-4">
                {SALON_VISITS.map((visit) => {
                  const booked = reservedIds.includes(visit.id);
                  return (
                    <div
                      key={visit.id}
                      style={{
                        borderColor: booked ? "var(--nvu-sage)" : "var(--nvu-rule)",
                        backgroundColor: "var(--nvu-bg-surface)",
                      }}
                      className="min-w-0 rounded-[14px] border p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="nvu-mono text-[10px] tracking-[0.12em] text-[var(--nvu-ochre-text)]">
                          {visit.code}
                        </span>
                        <NvuBadge tone={booked ? "sage" : "vellum"}>
                          <span>
                            {booked ? (isZh ? "已留座" : "Reserved") : isZh ? "开放预约" : "Open"}
                          </span>
                        </NvuBadge>
                      </div>
                      <h3 className="nvu-display mt-2 text-lg font-semibold text-[var(--nvu-ink)]">
                        {isZh ? visit.title.zh : visit.title.en}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--nvu-ink-secondary)]">
                        {isZh ? visit.detail.zh : visit.detail.en}
                      </p>
                      <div className="mt-3">
                        <NvuButton
                          size="sm"
                          variant={booked ? "vellum" : "terracotta"}
                          onClick={() => toggleSalon(visit.id)}
                        >
                          <NvuIcon icon={booked ? Check : Calendar} size="xs" />
                          <span>
                            {booked
                              ? isZh
                                ? "取消本次留座"
                                : "Release Seat"
                              : isZh
                                ? "预约沙龙席位"
                                : "Reserve Salon Seat"}
                          </span>
                        </NvuButton>
                      </div>
                    </div>
                  );
                })}
              </div>
            </NvuWhiplashFrame>
          </div>
        </section>
      </div>
    </div>
  );
}
