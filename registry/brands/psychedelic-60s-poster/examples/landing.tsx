import { Disc3, Music, Palette, Sun, Ticket } from "lucide-react";
import * as React from "react";
import {
  PsyBadge,
  PsyBallroomMark,
  PsyButton,
  PsyIcon,
  PsyPosterFrame,
  PsyPosterPlate,
  PsyTicketStub,
  PsyWaveDivider,
  type PsyDuotone,
  type PsyPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface FeaturedConcert {
  id: string;
  billNo: string;
  serial: string;
  plate: PsyPlateId;
  duotone: PsyDuotone;
  duotoneLabel: string;
  band: "band" | "plum" | "teal";
  title: { zh: string; en: string };
  venue: { zh: string; en: string };
  dateLabel: string;
  price: string;
  summary: { zh: string; en: string };
}

const CONCERTS: FeaturedConcert[] = [
  {
    id: "sunburst",
    billNo: "SBP-67-01",
    serial: "NO. 0674",
    plate: "fillmore-sunburst",
    duotone: "plum-marigold",
    duotoneLabel: "PLUM × MARIGOLD",
    band: "band",
    title: { zh: "旧金山夏至日冕迷幻之夜", en: "Summer Solstice Sunburst Ballroom" },
    venue: { zh: "日冕舞厅 · 旧金山海特街 1805 号", en: "Sunburst Ballroom · 1805 Haight St, SF" },
    dateLabel: "FRI–SUN · JUNE 16–18, 1967 · 8:00 PM",
    price: "$3.50 ADV",
    summary: {
      zh: "融合 1890 年代新艺术运动流动拱框与 1967 菲尔莫尔双色调套印：饱满李子紫与金盏花橙同心光环在暖奶油棉纸上绽放，并以孔雀青锚定演出票根层次。",
      en: "Fuses sinuous Art Nouveau arches with 1967 Fillmore offset lithography: Saturated Plum and Marigold sunburst rings bloom on warm cream rag with Peacock Teal ticket accents.",
    },
  },
  {
    id: "peacock",
    billNo: "SBP-67-07",
    serial: "NO. 0812",
    plate: "peacock-mandala",
    duotone: "plum-teal",
    duotoneLabel: "PLUM × PEACOCK",
    band: "plum",
    title: { zh: "孔雀蔓藤午夜电吉他专场", en: "Peacock Mandala Electric Nocturne" },
    venue: { zh: "阿瓦隆穹顶厅 · 萨特街", en: "Avalon Dome Hall · Sutter St, SF" },
    dateLabel: "SAT · JULY 22, 1967 · 9:00 PM",
    price: "$4.00 DOOR",
    summary: {
      zh: "以孔雀尾羽放射对称蔓藤演绎旧金山迷幻摇滚夜场：李子紫与孔雀青高对比双色调，在浅色海报宣纸与深色天鹅绒舞厅模式下皆保持清晰可读。",
      en: "Radial peacock feather scrollwork celebrates late-night San Francisco electric sets in high-contrast Plum and Peacock Teal duotone ink calibrated across Light and Dark polarity.",
    },
  },
  {
    id: "archway",
    billNo: "SBP-67-14",
    serial: "NO. 0945",
    plate: "cosmic-archway",
    duotone: "teal-marigold",
    duotoneLabel: "PEACOCK × MARIGOLD",
    band: "teal",
    title: { zh: "星云拱门秋分原声与迷幻实验", en: "Cosmic Archway Autumn Equinox" },
    venue: { zh: "金门公园声景厅", en: "Golden Gate Sound Pavilion, SF" },
    dateLabel: "FRI–SAT · SEPT 22–23, 1967 · 7:30 PM",
    price: "$3.00 ADV",
    summary: {
      zh: "层叠新艺术拱门包裹暖金盏花与深孔雀青双墨色带，配打孔撕口门票卡片与 Space Mono 复古流水印章，呈现地道 1967 独立音乐海报气息。",
      en: "Nested Art Nouveau arches wrap warm Marigold and Peacock Teal ink ribbons beside notched admission stubs stamped in Space Mono serials.",
    },
  },
];

export default function Psychedelic60sPosterLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(CONCERTS[0].id);
  const [rings, setRings] = React.useState(5);
  const [sunburstBg, setSunburstBg] = React.useState(true);

  const active = CONCERTS.find((c) => c.id === activeId) ?? CONCERTS[0];

  const tenets = [
    {
      code: "01 · DUOTONE WCAG AA",
      icon: Palette,
      title: isZh ? "高饱和三原墨严格达标 WCAG AA" : "Saturated Duotones Locked to WCAG AA",
      body: isZh
        ? "保留 1967 菲尔莫尔饱满李子紫、金盏花与孔雀青油墨魂魄，同时杜绝低反差荧光互撞，全量文字配对稳定 >= 4.86:1。"
        : "Captures authentic 1967 Fillmore Plum, Marigold, and Peacock inks while eliminating colliding low-contrast neons — every text pair holds >= 4.86:1.",
    },
    {
      code: "02 · ORGANIC CURVES",
      icon: Sun,
      title: isZh ? "新艺术流动弧线与日冕光环" : "Art-Nouveau-Meets-60s Organic Curves",
      body: isZh
        ? "以 18px 拱形海报框、蛇形纯 SVG 波纹分隔带与同心日冕洗染呈现奔放律动，正文卡片仍保持平稳清爽。"
        : "Expresses 1967 warmth via 18px arched frames, pure-SVG wave dividers, and concentric sunburst washes while keeping prose planes effortless to read.",
    },
    {
      code: "03 · TICKET STUB CRAFT",
      icon: Ticket,
      title: isZh ? "复古打孔撕口演唱会票根" : "Vintage Notched Concert Ticket Stubs",
      body: isZh
        ? "内置半圆打孔切口、虚线撕口与 ADMIT ONE 复古流水号卡片，让活动预约与典藏目录充满纸本触感。"
        : "Purpose-built semicircular side notches, perforated tear lines, and stamped ADMIT ONE serials infuse bookings and archives with tangible 1967 print craft.",
    },
  ];

  const lineups = [
    {
      code: "BILL 01 · JUNE 67",
      duotone: "PLUM × MARIGOLD",
      zh: "海特街日冕开幕三夜：迷幻民谣与电光风琴联演",
      en: "Haight-Ashbury Solstice Opening: Acid Folk & Electric Organ",
      badge: isZh ? "头版发售" : "1ST PRINT",
      tone: "plum" as const,
    },
    {
      code: "BILL 07 · JULY 67",
      duotone: "PLUM × PEACOCK",
      zh: "孔雀穹顶午夜场：双色调灯光投影与原声吉他即兴",
      en: "Peacock Dome Midnight: Liquid Light Show & Improv Ensemble",
      badge: isZh ? "余票紧张" : "LOW STUBS",
      tone: "teal" as const,
    },
    {
      code: "BILL 14 · SEPT 67",
      duotone: "PEACOCK × MARIGOLD",
      zh: "秋分海报版画义卖展：丝网套色与复古票根藏家夜",
      en: "Equinox Lithograph Fair: Collector Handbills & Stub Exchange",
      badge: isZh ? "开放预约" : "OPEN RSVP",
      tone: "marigold" as const,
    },
  ];

  return (
    <div
      className={`psy-root min-h-full w-full overflow-x-hidden ${sunburstBg ? "psy-sunburst-wash" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Ballroom Press Masthead */}
        <header className="psy-poster-frame flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <PsyBallroomMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="psy-mono text-[10px] font-bold tracking-[0.12em] text-[var(--psy-plum-text)] uppercase">
                SUNBURST BALLROOM PRESS · SAN FRANCISCO · 1967
              </div>
              <div className="psy-display text-lg font-black text-[var(--psy-ink)] sm:text-xl">
                {isZh ? "旧金山日冕舞厅海报印坊" : "Sunburst Ballroom Press"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PsyButton variant="cream" size="sm" onClick={() => setSunburstBg((v) => !v)}>
              <PsyIcon icon={Sun} size="xs" />
              <span>
                {sunburstBg
                  ? isZh
                    ? "日冕底纹：开"
                    : "Sunburst: ON"
                  : isZh
                    ? "日冕底纹：关"
                    : "Sunburst: OFF"}
              </span>
            </PsyButton>
            <PsyButton
              variant="marigold"
              size="sm"
              onClick={() => setRings((prev) => (prev === 3 ? 5 : prev === 5 ? 7 : 3))}
            >
              <PsyIcon icon={Disc3} size="xs" />
              <span>{isZh ? `光环：${rings} 圈` : `RINGS: ${rings}`}</span>
            </PsyButton>
            <PsyBadge tone="plum">SBP-67</PsyBadge>
          </div>
        </header>

        {/* Hero Fillmore Poster Showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <PsyPosterFrame
            billNo={active.billNo}
            duotone={active.duotoneLabel}
            title={
              isZh
                ? "1967 旧金山菲尔莫尔双色调迷幻海报"
                : "1967 San Francisco Fillmore Ink-Duotone Posters"
            }
            band={active.band}
            className="lg:col-span-7"
          >
            <p className="text-sm leading-relaxed font-medium text-[var(--psy-ink-secondary)]">
              {isZh
                ? "融合新艺术运动有机曲线与六十年代旧金山摇滚海报精神：以严格达标 WCAG AA 的李子紫、金盏花橙与孔雀青双色油墨，搭配复古打孔撕口票根，为音乐节与文化档案注入鲜活律动。"
                : "Marries sinuous Art Nouveau ornament with 1967 San Francisco Fillmore concert lithography: WCAG AA-calibrated Plum, Marigold, and Peacock Teal ink duotones paired with notched admission stubs."}
            </p>

            {/* 3-Show Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {CONCERTS.map((show) => {
                const selected = show.id === active.id;
                return (
                  <PsyButton
                    key={show.id}
                    variant={selected ? "plum" : "cream"}
                    size="sm"
                    onClick={() => setActiveId(show.id)}
                  >
                    <span className="psy-mono">{show.billNo}</span>
                    <span>{show.serial}</span>
                  </PsyButton>
                );
              })}
            </div>

            {/* Active Concert Curatorial Card */}
            <div
              style={{
                backgroundColor: "var(--psy-bg-surface)",
                borderColor: "var(--psy-border-strong)",
              }}
              className="mt-5 rounded-[var(--psy-radius-control)] border-2 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="psy-display text-base font-black text-[var(--psy-ink)] sm:text-lg">
                  {isZh ? active.title.zh : active.title.en}
                </div>
                <PsyBadge tone="teal">{active.duotoneLabel}</PsyBadge>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--psy-ink-secondary)] sm:text-sm">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
              <div className="mt-4">
                <PsyWaveDivider label={`${active.billNo} · ${active.price}`} />
              </div>
            </div>
          </PsyPosterFrame>

          {/* Right Live SVG Poster Plate + Vintage Ticket Stub */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div
              style={{ boxShadow: "var(--psy-shadow-card)" }}
              className="psy-poster-bloom rounded-[var(--psy-radius-control)]"
              key={`${active.id}-${rings}`}
            >
              <PsyPosterPlate
                plate={active.plate}
                duotone={active.duotone}
                rings={rings}
                headline={`${active.billNo} · ${active.duotoneLabel}`}
                className="h-60 w-full sm:h-64"
              />
            </div>

            <PsyTicketStub
              serial={active.serial}
              showTitle={isZh ? active.title.zh : active.title.en}
              venue={isZh ? active.venue.zh : active.venue.en}
              dateLabel={active.dateLabel}
              price={active.price}
              duotoneLabel={active.duotoneLabel}
            />
          </div>
        </div>

        {/* Three 1967 Poster Principles */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tenets.map((t) => (
            <PsyPosterFrame key={t.code} billNo={t.code} band="surface">
              <div className="flex items-center gap-2.5">
                <div
                  style={{
                    backgroundColor: "var(--psy-plum)",
                    color: "var(--psy-on-plum)",
                    borderColor: "var(--psy-border-strong)",
                  }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2"
                >
                  <PsyIcon icon={t.icon} size="sm" />
                </div>
                <h3 className="psy-display text-sm leading-snug font-black text-[var(--psy-ink)]">
                  {t.title}
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--psy-ink-secondary)]">
                {t.body}
              </p>
            </PsyPosterFrame>
          ))}
        </div>

        {/* Summer 1967 Season Bills */}
        <PsyPosterFrame
          billNo="SUMMER OF 1967 · CONCERT SERIES"
          duotone="SAN FRANCISCO BALLROOMS"
          title={isZh ? "1967 夏季演出海报日程" : "1967 Ballroom Concert Poster Calendar"}
          band="cream"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {lineups.map((item) => (
              <div
                key={item.code}
                style={{
                  backgroundColor: "var(--psy-bg-surface)",
                  borderColor: "var(--psy-border-strong)",
                }}
                className="flex min-w-0 flex-col justify-between rounded-[var(--psy-radius-control)] border-2 p-4"
              >
                <div>
                  <div className="psy-mono flex items-center justify-between gap-2 text-[10px] font-bold text-[var(--psy-plum-text)] uppercase">
                    <span>{item.code}</span>
                    <span>{item.duotone}</span>
                  </div>
                  <div className="psy-display mt-2 text-sm leading-snug font-black text-[var(--psy-ink)]">
                    {isZh ? item.zh : item.en}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-dashed border-[var(--psy-border-strong)] pt-3">
                  <PsyBadge tone={item.tone}>{item.badge}</PsyBadge>
                  <span className="psy-mono flex items-center gap-1 text-[10px] font-bold text-[var(--psy-teal-text)]">
                    <PsyIcon icon={Music} size="xs" />
                    <span>LITHO</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </PsyPosterFrame>
      </div>
    </div>
  );
}
