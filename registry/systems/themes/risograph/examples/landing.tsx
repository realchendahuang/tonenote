import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  Crop,
  Layers,
  MapPin,
  Printer,
  Sparkles,
  Ticket,
} from "lucide-react";
import * as React from "react";
import {
  describeRsoOverprint,
  RSO_DRUM_LIST,
  RSO_DRUMS,
  RsoBadge,
  RsoButton,
  RsoCropFrame,
  RsoDrumPill,
  RsoIcon,
  RsoMark,
  RsoMisregSlider,
  RsoOverprintText,
  RsoStamp,
  type RsoDrumId,
  type RsoLocale,
} from "../primitives";

interface FairEdition {
  id: string;
  code: string;
  title: { zh: string; en: string };
  author: { zh: string; en: string };
  drumA: RsoDrumId;
  drumB: RsoDrumId;
  paper: string;
  editionSize: string;
  price: string;
  blurb: { zh: string; en: string };
}

const EDITIONS: FairEdition[] = [
  {
    id: "ed-01",
    code: "KB-041",
    title: { zh: "《东京双色霓虹图鉴》", en: "Two-Drum Nocturne Atlas" },
    author: { zh: "小林直美 · 孔版社", en: "Naomi Hayashi · Koban" },
    drumA: "pink",
    drumB: "blue",
    paper: "MUNKEN 120G",
    editionSize: "ED. 150",
    price: "$28",
    blurb: {
      zh: "荧光粉与钴蓝在再生纸上叠出 32 页夜间建筑与招牌网点版画。",
      en: "32 pages of nocturnal architecture overprinted in Fluorescent Pink & Cobalt.",
    },
  },
  {
    id: "ed-02",
    code: "KB-042",
    title: { zh: "《植物标本与半色调》", en: "Botanical Halftone Specimen" },
    author: { zh: "林川 · 独立制版室", en: "Lin Chuan · Stencil Lab" },
    drumA: "yellow",
    drumB: "blue",
    paper: "KRAFT 150G",
    editionSize: "ED. 200",
    price: "$24",
    blurb: {
      zh: "向日葵黄与钴蓝双版叠出天然松针绿，收录 48 枚手工网点蕨类标本。",
      en: "Sunflower Yellow over Cobalt producing botanical forest greens across 48 plates.",
    },
  },
  {
    id: "ed-03",
    code: "KB-043",
    title: { zh: "《错位之美：1mm 的诗学》", en: "The Poetics of 1mm Drift" },
    author: { zh: "Sora & K. · 特邀策展", en: "Sora & K. · Guest Press" },
    drumA: "red",
    drumB: "yellow",
    paper: "COTTON 240G",
    editionSize: "ED. 100",
    price: "$34",
    blurb: {
      zh: "明朱红与向日葵黄的骑马钉展览特刊，记录机械滚筒套印的偶然艺术。",
      en: "Saddle-stitched Bright Red & Yellow monograph celebrating analog registration drift.",
    },
  },
];

export default function RisographLandingExample({ locale = "zh" }: { locale?: RsoLocale }) {
  const isZh = locale === "zh";

  const [plateA, setPlateA] = React.useState<RsoDrumId>("pink");
  const [plateB, setPlateB] = React.useState<RsoDrumId>("blue");
  const [offsetPx, setOffsetPx] = React.useState<number>(3);
  const [reservedIds, setReservedIds] = React.useState<string[]>(["ed-01"]);
  const [passBooked, setPassBooked] = React.useState(false);

  const toggleReserve = (id: string) => {
    setReservedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const overlapText = describeRsoOverprint(plateA, plateB, locale);

  return (
    <div className="rso-canvas min-h-screen w-full min-w-0 overflow-x-hidden">
      {/* Pressroom Top Navbar */}
      <header className="border-b-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-surface)] px-4 py-3.5 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <RsoMark className="h-9 w-9" offset={Math.min(4, offsetPx)} />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--rso-font-display)" }}
                className="truncate text-base font-extrabold uppercase tracking-tight"
              >
                {isZh ? "孔版社 · KOBAN PRESS" : "KOBAN RISO PRESS"}
              </div>
              <div
                style={{ fontFamily: "var(--rso-font-mono)" }}
                className="text-[10px] font-bold uppercase tracking-widest text-[var(--rso-ink-muted)]"
              >
                {isZh
                  ? "第 09 届独立艺术书展 · 2-DRUM EDITION"
                  : "9TH INDIE ART BOOK FAIR · 2-DRUM"}
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-1.5 md:flex" aria-label="Main">
            {(isZh
              ? ["实时叠印台", "参展刊物", "滚筒工坊", "展会通行证"]
              : ["Overprint", "Editions", "Press Studio", "Fair Pass"]
            ).map((item) => (
              <button
                key={item}
                type="button"
                className="rso-focusable cursor-pointer rounded-[2px] border border-transparent px-3 py-1.5 text-xs font-bold hover:border-[var(--rso-rule)] hover:bg-[var(--rso-surface-alt)]"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <RsoButton
              size="sm"
              tone={passBooked ? "green" : "pink"}
              onClick={() => setPassBooked((v) => !v)}
            >
              <RsoIcon icon={passBooked ? Check : Ticket} size="xs" />
              {passBooked
                ? isZh
                  ? "已领展票 ⊕"
                  : "PASS STAMPED ⊕"
                : isZh
                  ? "预约书展票"
                  : "BOOK FAIR PASS"}
            </RsoButton>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6 lg:px-10">
        {/* HERO SECTION with Live 2-Drum Ink Switcher & Misregistration Poster */}
        <section className="grid items-stretch gap-7 lg:grid-cols-12">
          {/* Left Manifesto & Interactive Ink Controls */}
          <div className="min-w-0 flex flex-col justify-between space-y-6 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <RsoBadge tone="yellow">⊕ OCT 18–20 · HALL B</RsoBadge>
                <RsoBadge tone="blue">
                  {isZh ? "大豆油墨 · 现场双色印制" : "LIVE 2-DRUM SOY PRESS"}
                </RsoBadge>
                <RsoBadge tone="paper">{isZh ? "128 家独立厂牌" : "128 INDIE PRESSES"}</RsoBadge>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl">
                <RsoOverprintText
                  text={
                    isZh
                      ? "让两枚油墨滚筒，在再生纸上自由交叠。"
                      : "Two Soy-Ink Drums. One Uncoated Sheet."
                  }
                  plateA={plateA}
                  plateB={plateB}
                  offset={offsetPx}
                />
              </h1>

              <p className="max-w-xl text-sm font-medium leading-relaxed text-[var(--rso-ink-secondary)] sm:text-base">
                {isZh
                  ? "欢迎来到孔版独立艺术书展。切换下方 A/B 大豆油墨滚筒并拖动套印错位滑块，实时体验纸张两次通过滚筒所诞生的半色调网点与第三种叠印色。"
                  : "Welcome to the Koban Independent Art Book Fair. Switch Soy-Ink Drums A & B below and drag the registration offset slider to experience live analog overprint chemistry."}
              </p>
            </div>

            {/* Interactive Live Ink & Offset Control Deck */}
            <RsoCropFrame
              label={isZh ? "实时双滚筒调色与错位控制台" : "LIVE 2-DRUM INK & MISREGISTRATION DECK"}
              cornerTag={`⊕ +${offsetPx}PX`}
              tone="surface"
              className="space-y-4"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="min-w-0 space-y-2">
                  <div
                    style={{ fontFamily: "var(--rso-font-mono)" }}
                    className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--rso-ink-muted)]"
                  >
                    {isZh ? "滚筒 A (主版)" : "DRUM A (BASE)"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {RSO_DRUM_LIST.map((d) => (
                      <RsoDrumPill
                        key={d.id}
                        drum={d.id}
                        locale={locale}
                        compact
                        selected={plateA === d.id}
                        onClick={() => setPlateA(d.id)}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 space-y-2">
                  <div
                    style={{ fontFamily: "var(--rso-font-mono)" }}
                    className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--rso-ink-muted)]"
                  >
                    {isZh ? "滚筒 B (叠印错位版)" : "DRUM B (OVERPRINT)"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {RSO_DRUM_LIST.map((d) => (
                      <RsoDrumPill
                        key={d.id}
                        drum={d.id}
                        locale={locale}
                        compact
                        selected={plateB === d.id}
                        onClick={() => setPlateB(d.id)}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-dashed border-[var(--rso-rule-subtle)] pt-3.5">
                <RsoMisregSlider value={offsetPx} onChange={setOffsetPx} locale={locale} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[2px] border border-[var(--rso-rule-subtle)] bg-[var(--rso-surface-alt)] px-3 py-2 text-xs">
                <span className="font-bold">
                  <span style={{ color: RSO_DRUMS[plateA].inkTextVar }}>
                    {RSO_DRUMS[plateA].name[locale]}
                  </span>
                  {" × "}
                  <span style={{ color: RSO_DRUMS[plateB].inkTextVar }}>
                    {RSO_DRUMS[plateB].name[locale]}
                  </span>
                  {" → "}
                  <span>{overlapText}</span>
                </span>
                <span
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="text-[10px] font-extrabold uppercase text-[var(--rso-ink-muted)]"
                >
                  70 LPI · 150 GSM
                </span>
              </div>
            </RsoCropFrame>

            <div className="flex flex-wrap items-center gap-3">
              <RsoButton size="lg" tone="blue" onClick={() => setPassBooked(true)}>
                <RsoIcon icon={Printer} size="sm" />
                {isZh ? "领取书展现场打样券" : "Claim On-Site Proof Ticket"}
                <RsoIcon icon={ArrowRight} size="sm" />
              </RsoButton>
              <RsoButton
                size="lg"
                tone="yellow"
                onClick={() => {
                  const pairs: [RsoDrumId, RsoDrumId][] = [
                    ["pink", "blue"],
                    ["yellow", "pink"],
                    ["blue", "yellow"],
                    ["red", "green"],
                  ];
                  const idx = pairs.findIndex((p) => p[0] === plateA && p[1] === plateB);
                  const next = pairs[(idx + 1) % pairs.length];
                  setPlateA(next[0]);
                  setPlateB(next[1]);
                }}
              >
                <RsoIcon icon={Sparkles} size="sm" />
                {isZh ? "随机换一套双色滚筒" : "Shuffle 2-Drum Pairing"}
              </RsoButton>
            </div>
          </div>

          {/* Right Live Risograph Exhibition Poster Proof */}
          <div className="min-w-0 lg:col-span-5">
            <RsoCropFrame
              label={isZh ? "现场特展海报打样 · A3 PROOF" : "EXHIBITION POSTER PROOF · A3"}
              cornerTag="ED. 001/250"
              className="flex h-full flex-col justify-between gap-4"
            >
              <div className="rso-isolate relative flex min-h-[340px] flex-1 flex-col justify-between overflow-hidden rounded-[2px] border-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-paper)] p-5">
                {/* Halftone Corner Field Plate A */}
                <div
                  aria-hidden="true"
                  style={{ color: RSO_DRUMS[plateA].cssVar }}
                  className="rso-overprint-layer rso-halftone-45 pointer-events-none absolute top-0 right-0 h-44 w-44"
                />
                {/* Halftone Bottom Band Plate B */}
                <div
                  aria-hidden="true"
                  style={{
                    color: RSO_DRUMS[plateB].cssVar,
                    transform: `translate(${offsetPx}px, ${offsetPx}px)`,
                    transition: "transform 110ms var(--rso-ease-feed)",
                  }}
                  className="rso-overprint-layer rso-halftone-70 pointer-events-none absolute bottom-0 left-0 h-28 w-full opacity-75"
                />

                {/* Top Poster Technical Header */}
                <div
                  style={{ fontFamily: "var(--rso-font-mono)" }}
                  className="relative z-10 flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider"
                >
                  <span>⊕ KOBAN 2026</span>
                  <span>
                    {RSO_DRUMS[plateA].code} + {RSO_DRUMS[plateB].code}
                  </span>
                </div>

                {/* Central Overlapping Geometric Print Artwork */}
                <div className="rso-isolate relative z-10 my-4 flex h-44 items-center justify-center">
                  {/* Plate A Disc */}
                  <div
                    style={{ backgroundColor: RSO_DRUMS[plateA].cssVar }}
                    className="rso-overprint-layer absolute h-32 w-32 -translate-x-7 -translate-y-2 rounded-full"
                  />
                  {/* Plate B Arch Block shifted by misregistration */}
                  <div
                    style={{
                      backgroundColor: RSO_DRUMS[plateB].cssVar,
                      transform: `translate(${24 + offsetPx * 1.8}px, ${10 + offsetPx * 1.2}px)`,
                      transition: "transform 110ms var(--rso-ease-feed)",
                    }}
                    className="rso-overprint-layer absolute h-32 w-28 rounded-t-full"
                  />
                  {/* Crisp Registration Frame */}
                  <div className="pointer-events-none relative flex h-36 w-48 items-center justify-center border border-dashed border-[var(--rso-rule)]">
                    <RsoOverprintText
                      text="ZINE 09"
                      plateA={plateA}
                      plateB={plateB}
                      offset={offsetPx}
                      className="text-3xl tracking-wider"
                    />
                  </div>
                </div>

                {/* Poster Bottom Colophon */}
                <div className="relative z-10 flex flex-wrap items-end justify-between gap-2 border-t-[1.5px] border-[var(--rso-rule)] bg-[var(--rso-surface)]/95 p-3">
                  <div>
                    <div
                      style={{ fontFamily: "var(--rso-font-display)" }}
                      className="text-sm font-extrabold uppercase"
                    >
                      {isZh ? "未涂布纸张与大豆油墨展" : "UNCOATED PAPER & SOY INK"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--rso-font-mono)" }}
                      className="mt-0.5 flex flex-wrap items-center gap-3 text-[10px] font-bold text-[var(--rso-ink-muted)]"
                    >
                      <span className="inline-flex items-center gap-1">
                        <RsoIcon icon={Calendar} size="xs" />
                        OCT 18–20
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <RsoIcon icon={MapPin} size="xs" />
                        {isZh ? "旧印刷厂 B 馆" : "OLD MILL HALL B"}
                      </span>
                    </div>
                  </div>
                  <RsoBadge tone="ink">+{offsetPx}PX DRIFT</RsoBadge>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { k: "128", v: isZh ? "参展独立社" : "Presses" },
                  { k: "5 DRUMS", v: isZh ? "现场开放滚筒" : "Live Drums" },
                  { k: "100%", v: isZh ? "植物大豆墨" : "Soy Ink" },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    className="min-w-0 rounded-[2px] border border-[var(--rso-rule-subtle)] bg-[var(--rso-surface-alt)] px-2 py-2"
                  >
                    <div
                      style={{ fontFamily: "var(--rso-font-mono)" }}
                      className="text-xs font-extrabold tabular-nums"
                    >
                      {stat.k}
                    </div>
                    <div className="text-[10px] font-semibold text-[var(--rso-ink-muted)]">
                      {stat.v}
                    </div>
                  </div>
                ))}
              </div>
            </RsoCropFrame>
          </div>
        </section>

        {/* FEATURED ART-BOOK EDITIONS */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b-[1.5px] border-[var(--rso-rule)] pb-3">
            <div>
              <div
                style={{ fontFamily: "var(--rso-font-mono)", color: "var(--rso-pink-ink)" }}
                className="text-[11px] font-extrabold uppercase tracking-wider"
              >
                ⊕ {isZh ? "本届书展精选孔版新刊" : "FEATURED FAIR EDITIONS"}
              </div>
              <h2
                style={{ fontFamily: "var(--rso-font-display)" }}
                className="mt-1 text-2xl font-extrabold sm:text-3xl"
              >
                {isZh ? "限量编号画册与独立小志" : "Numbered Riso Zines & Monographs"}
              </h2>
            </div>
            <RsoBadge tone="paper">
              <RsoIcon icon={BookOpen} size="xs" />
              {isZh ? `已收藏 ${reservedIds.length} 册` : `${reservedIds.length} RESERVED`}
            </RsoBadge>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {EDITIONS.map((ed) => {
              const isReserved = reservedIds.includes(ed.id);
              const dA = RSO_DRUMS[ed.drumA];
              const dB = RSO_DRUMS[ed.drumB];
              return (
                <RsoCropFrame
                  key={ed.id}
                  label={`${ed.code} · ${ed.paper}`}
                  cornerTag={ed.editionSize}
                  className="flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    {/* Mini Overprint Cover Art */}
                    <div className="rso-isolate relative flex h-32 items-center justify-center overflow-hidden rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-paper)] p-3">
                      <div
                        style={{ color: dA.cssVar }}
                        className="rso-overprint-layer rso-halftone-45 absolute inset-0"
                      />
                      <div
                        style={{ backgroundColor: dA.cssVar }}
                        className="rso-overprint-layer absolute left-8 h-16 w-16 rounded-full"
                      />
                      <div
                        style={{
                          backgroundColor: dB.cssVar,
                          transform: `translate(${offsetPx * 1.4}px, ${offsetPx}px)`,
                        }}
                        className="rso-overprint-layer absolute right-9 h-16 w-16 rounded-[2px]"
                      />
                      <span
                        style={{ fontFamily: "var(--rso-font-mono)" }}
                        className="relative z-10 rounded-[2px] border border-[var(--rso-rule)] bg-[var(--rso-surface)] px-2 py-0.5 text-[10px] font-extrabold uppercase"
                      >
                        {dA.name[locale]} × {dB.name[locale]}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3
                        style={{ fontFamily: "var(--rso-font-display)" }}
                        className="text-lg font-extrabold leading-snug"
                      >
                        {ed.title[locale]}
                      </h3>
                      <div
                        style={{ fontFamily: "var(--rso-font-mono)" }}
                        className="text-[11px] font-bold text-[var(--rso-ink-muted)]"
                      >
                        {ed.author[locale]}
                      </div>
                      <p className="pt-1 text-xs font-medium leading-relaxed text-[var(--rso-ink-secondary)]">
                        {ed.blurb[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-dashed border-[var(--rso-rule-subtle)] pt-3">
                    <span
                      style={{ fontFamily: "var(--rso-font-mono)" }}
                      className="text-lg font-extrabold tabular-nums"
                    >
                      {ed.price}
                    </span>
                    <RsoButton
                      size="sm"
                      tone={isReserved ? "green" : ed.drumA}
                      active={isReserved}
                      onClick={() => toggleReserve(ed.id)}
                    >
                      <RsoIcon icon={isReserved ? Check : Layers} size="xs" />
                      {isReserved
                        ? isZh
                          ? "已预留样书"
                          : "RESERVED"
                        : isZh
                          ? "预留限量版"
                          : "RESERVE COPY"}
                    </RsoButton>
                  </div>
                </RsoCropFrame>
              );
            })}
          </div>
        </section>

        {/* STUDIO PROCESS FOOTER STRIP */}
        <RsoCropFrame
          label={isZh ? "现场开放印制工艺" : "ON-SITE DUPLICATOR CRAFT"}
          cornerTag="ZERO SOLVENTS"
          tone="alt"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              {
                stamp: "drum" as const,
                title: isZh ? "纯大豆植物油墨" : "Soy-Based Spot Drums",
                desc: isZh
                  ? "零挥发有机溶剂，半透明墨层在暖再生纸上自然渗入并叠出第三色。"
                  : "Solvent-free botanical inks soaking naturally into warm uncoated stock.",
              },
              {
                stamp: "registration" as const,
                title: isZh ? "双版套准与手工装订" : "2-Plate Reg & Saddle Stitch",
                desc: isZh
                  ? "现场提供 0–4mm 精确微调与骑马钉裁切，每册均盖印独立限量版号。"
                  : "Live registration tuning, guillotine trimming, and hand-numbered colophons.",
              },
              {
                stamp: "halftone-sun" as const,
                title: isZh ? "70 LPI 经典半色调" : "70 LPI Halftone Screening",
                desc: isZh
                  ? "告别死板平滑数码渐变，用可见颗粒网点保留温度与手作质感。"
                  : "Visible circular dot grain preserving tactile warmth across tonal ramps.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex min-w-0 items-start gap-3 rounded-[2px] border border-[var(--rso-rule-subtle)] bg-[var(--rso-surface)] p-3.5"
              >
                <RsoStamp kind={item.stamp} className="h-11 w-11 shrink-0" />
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-1.5 text-sm font-extrabold">
                    <RsoIcon icon={Crop} size="xs" />
                    <span className="truncate">{item.title}</span>
                  </div>
                  <p className="text-xs font-medium leading-relaxed text-[var(--rso-ink-secondary)]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RsoCropFrame>
      </div>
    </div>
  );
}
