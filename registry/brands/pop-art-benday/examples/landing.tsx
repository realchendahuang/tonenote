import { Grid2x2, Layers, Palette, Printer, Sparkles } from "lucide-react";
import * as React from "react";
import {
  BdyBadge,
  BdyButton,
  BdyCaptionPlaque,
  BdyGalleryFrame,
  BdyGalleryMark,
  BdyIcon,
  BdyPrintPlate,
  BdyRegistrationBar,
  type BdyDotPitch,
  type BdyPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface FeaturedPrint {
  id: string;
  code: string;
  edition: string;
  screen: string;
  plate: BdyPlateId;
  band: "canary" | "cobalt" | "vermilion";
  title: { zh: string; en: string };
  medium: { zh: string; en: string };
  dimensions: string;
  summary: { zh: string; en: string };
}

const PRINTS: FeaturedPrint[] = [
  {
    id: "brushstroke",
    code: "MSG-64-01",
    edition: "ED. 14/50",
    screen: "4-SCREEN · 45°",
    plate: "brushstroke-ribbon",
    band: "canary",
    title: { zh: "巨幅钴蓝与朱红笔触四号", en: "Cobalt & Vermilion Brushstroke No. 4" },
    medium: { zh: "310g 棉纸四色丝网与本戴网点", en: "4-Screen Serigraph & Ben-Day on 310gsm Rag" },
    dimensions: "91.4 × 66.0 CM",
    summary: {
      zh: "将即兴油画笔触解构为硬朗的 3px 印度墨轮廓与放大 45° 错排本戴网点，以钴蓝、朱红与金丝雀黄三原色呈现 1964 年纽约波普画廊宣言。",
      en: "Distills an expressive painted brushstroke into bold 3px India ink outlines, magnified 45-degree Ben-Day dots, and punchy Cobalt, Vermilion, and Canary primary screens.",
    },
  },
  {
    id: "telephone",
    code: "MSG-64-07",
    edition: "ED. 09/40",
    screen: "3-SCREEN · COARSE",
    plate: "telephone-burst",
    band: "cobalt",
    title: { zh: "金丝雀拨盘电话波普版画", en: "Canary Rotary Telephone Serigraph" },
    medium: { zh: "手工丝网套印与粗网点底纹", en: "Hand-Pulled Silkscreen with Coarse Halftone" },
    dimensions: "76.2 × 76.2 CM",
    summary: {
      zh: "把日常工业拨盘电话放大为纪念碑式几何图标：波普朱红半色调背景托起主钴蓝机身与金丝雀听筒，严守零模糊硬朗边缘。",
      en: "Elevates an everyday rotary desk telephone into monumental commercial iconography: vermilion Ben-Day background behind cobalt and canary keyplates.",
    },
  },
  {
    id: "quad",
    code: "MSG-64-12",
    edition: "AP 03/10",
    screen: "QUAD COLORWAY",
    plate: "cmyk-quad-grid",
    band: "vermilion",
    title: { zh: "四色变体连续丝网联屏", en: "Four-Colorway Serialized Quad Print" },
    medium: { zh: "沃霍尔式四色变体丝网套印", en: "Serialized Four-Pass Gallery Colorway Grid" },
    dimensions: "101.6 × 101.6 CM",
    summary: {
      zh: "同一印度墨主版在钴蓝、金丝雀黄、波普朱红与丝网品红四个独立色域中连续刮印，致敬 1960 年代波普工厂复制与画廊版次哲学。",
      en: "One crisp India-ink keyplate pulled sequentially across Cobalt, Canary, Vermilion, and Magenta fields, celebrating 1960s serialized silkscreen editions.",
    },
  },
];

export default function PopArtBendayLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(PRINTS[0].id);
  const [dotPitch, setDotPitch] = React.useState<BdyDotPitch>("medium");
  const [wallDots, setWallDots] = React.useState(true);

  const active = PRINTS.find((p) => p.id === activeId) ?? PRINTS[0];

  const tenets = [
    {
      code: "01 · BEN-DAY SCREEN",
      icon: Sparkles,
      title: isZh ? "纯 CSS 45° 本戴半色调网屏" : "Pure-CSS 45° Ben-Day Dot Screens",
      body: isZh
        ? "彻底拒绝柔和渐变与位图贴图，以双层错位径向渐变构造清晰可辨的本戴网点阵，自由切换粗/中/细网目。"
        : "Replaces smooth gradients with pure-CSS staggered radial Ben-Day dot screens — crisp, crisp-edged, and scalable across coarse, medium, and fine pitches.",
    },
    {
      code: "02 · 3PX KEYPLATE",
      icon: Layers,
      title: isZh ? "3px 印度墨框与错位网点影" : "3px India Ink & Offset Halftone Shadows",
      body: isZh
        ? "每一个画廊面板均以 3px 硬黑（暗色切换为亮粉笔白）描边并配实体硬偏移或钴蓝本戴投影板，零圆角玻璃模糊。"
        : "Every exhibition card locks inside a 3px uniform keyplate rule with hard offset shadows or cobalt halftone plates — zero soft blur or rounded glass.",
    },
    {
      code: "03 · PRIMARY AAA",
      icon: Palette,
      title: isZh ? "原色张力与金丝雀黄 AAA 铁律" : "Primary Triad & Canary AAA Discipline",
      body: isZh
        ? "主钴蓝、波普朱红、丝网品红与金丝雀黄全部经过数学级对比度校准，其中金丝雀黄严配 #111111 印度墨达到 11.94:1 AAA。"
        : "Primary Cobalt, Pop Vermilion, Magenta, and Canary Yellow are calibrated >= 4.5:1 AA, with Canary strictly locked to #111111 India ink at 11.94:1 AAA.",
    },
  ];

  const shows = [
    {
      code: "EXH · SPRING 64",
      passes: "4-SCREEN",
      zh: "机械网点与纪念碑笔触：1960 年代纽约丝网版画回顾展",
      en: "Mechanical Dots & Monumental Brushstrokes: 1964 New York Serigraphs",
      status: isZh ? "主厅展出" : "MAIN HALL",
      tone: "canary" as const,
    },
    {
      code: "EXH · SUMMER 64",
      passes: "QUAD EDITION",
      zh: "四色变体矩阵：复制时代的波普色彩分色实验",
      en: "Quad Colorway Matrix: Pop Art Color Separation in the Age of Print",
      status: isZh ? "藏家预展" : "PREVIEW",
      tone: "cobalt" as const,
    },
    {
      code: "EXH · AUTUMN 64",
      passes: "3-SCREEN",
      zh: "午夜展厅特别企划：暗底荧光钴蓝与金丝雀黄丝网夜场",
      en: "Midnight Gallery Special: Nocturnal Cobalt & Canary Silkscreen Room",
      status: isZh ? "开放预约" : "OPEN RSVP",
      tone: "magenta" as const,
    },
  ];

  return (
    <div
      className={`bdy-root min-h-full w-full overflow-x-hidden ${wallDots ? "bdy-benday-ink" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Gallery Masthead */}
        <header className="bdy-frame flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <BdyGalleryMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="bdy-mono text-[10px] font-bold tracking-[0.14em] text-[var(--bdy-cobalt-text)] uppercase">
                MERCER SCREENPRINT GALLERY · NEW YORK · EST. 1964
              </div>
              <div className="bdy-display text-lg font-black text-[var(--bdy-ink)] uppercase sm:text-xl">
                {isZh ? "默瑟丝网波普画廊" : "Mercer Screenprint Gallery"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <BdyButton variant="gallery" size="sm" onClick={() => setWallDots((v) => !v)}>
              <BdyIcon icon={Grid2x2} size="xs" />
              <span>
                {wallDots
                  ? isZh
                    ? "展墙网点：开"
                    : "Wall Dots: ON"
                  : isZh
                    ? "展墙网点：关"
                    : "Wall Dots: OFF"}
              </span>
            </BdyButton>
            <BdyButton
              variant="canary"
              size="sm"
              onClick={() =>
                setDotPitch((prev) =>
                  prev === "coarse" ? "medium" : prev === "medium" ? "fine" : "coarse"
                )
              }
            >
              <BdyIcon icon={Printer} size="xs" />
              <span>
                {isZh ? `网目：${dotPitch.toUpperCase()}` : `PITCH: ${dotPitch.toUpperCase()}`}
              </span>
            </BdyButton>
            <BdyBadge tone="vermilion">MSG-64</BdyBadge>
          </div>
        </header>

        {/* Hero Gallery Wall Showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <BdyGalleryFrame
            edition={active.code}
            screen={active.screen}
            title={
              isZh
                ? "把商业网点放大为画廊纪念碑"
                : "Magnified Ben-Day Halftones & Primary Silkscreens"
            }
            band={active.band}
            className="lg:col-span-7"
          >
            <p className="text-sm leading-relaxed font-medium text-[var(--bdy-ink-secondary)]">
              {isZh
                ? "承袭 1960 年代利希滕斯坦与沃霍尔纽约丝网画廊视觉体系：用纯 CSS 径向本戴网屏、3px 浓印度墨边框、错位网点影与主钴蓝/朱红/金丝雀黄高对比套色构建张力十足的现代波普界面。"
                : "Rooted in 1960s Roy Lichtenstein & Andy Warhol gallery serigraphy: pure-CSS staggered Ben-Day screens, bold 3px India ink frames, offset halftone shadows, and punchy primary-color ink separations."}
            </p>

            {/* 3-Print Retrospective Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {PRINTS.map((print) => {
                const selected = print.id === active.id;
                return (
                  <BdyButton
                    key={print.id}
                    variant={selected ? "cobalt" : "gallery"}
                    size="sm"
                    onClick={() => setActiveId(print.id)}
                  >
                    <span className="bdy-mono">{print.code}</span>
                    <span>{print.edition}</span>
                  </BdyButton>
                );
              })}
            </div>

            {/* Active Edition Essay */}
            <div
              style={{
                backgroundColor: "var(--bdy-bg-surface)",
                borderColor: "var(--bdy-border-strong)",
              }}
              className="mt-5 border-2 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="bdy-display text-base font-black text-[var(--bdy-ink)] uppercase sm:text-lg">
                  {isZh ? active.title.zh : active.title.en}
                </div>
                <BdyBadge tone="canary">{active.edition}</BdyBadge>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--bdy-ink-secondary)] sm:text-sm">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
              <div className="mt-4">
                <BdyRegistrationBar
                  edition={active.edition}
                  pitchLabel={`BEN-DAY · ${dotPitch.toUpperCase()}`}
                />
              </div>
            </div>
          </BdyGalleryFrame>

          {/* Right Framed Print atop Offset Halftone Plate + Wall Plaque */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="bdy-halftone-plate mr-2 mb-2">
              <div className="bdy-plate-pop relative z-10">
                <BdyPrintPlate
                  plate={active.plate}
                  dotPitch={dotPitch}
                  caption={isZh ? active.title.zh : active.title.en.toUpperCase()}
                  className="h-60 w-full"
                />
              </div>
            </div>
            <BdyCaptionPlaque
              catalogCode={active.code}
              title={isZh ? active.title.zh : active.title.en}
              year="1964"
              medium={isZh ? active.medium.zh : active.medium.en}
              dimensions={active.dimensions}
              edition={active.edition}
            />
          </div>
        </div>

        {/* Three Pop Art Screenprint Tenets */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tenets.map((tenet) => (
            <BdyGalleryFrame key={tenet.code} edition={tenet.code} title={tenet.title} band="white">
              <div className="mb-3 flex items-center gap-2 text-[var(--bdy-cobalt-text)]">
                <BdyIcon icon={tenet.icon} size="md" />
                <span className="bdy-mono text-[10px] font-bold tracking-[0.12em]">
                  1964 SERIGRAPH RULE
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--bdy-ink-secondary)] sm:text-sm">
                {tenet.body}
              </p>
            </BdyGalleryFrame>
          ))}
        </div>

        {/* Exhibition Calendar */}
        <BdyGalleryFrame
          edition="MERCER GALLERY CALENDAR · 1964"
          screen="OPEN EDITION SCHEDULE"
          title={isZh ? "年度丝网波普特展排期" : "Annual Silkscreen Exhibition Schedule"}
          band="surface"
          benday
        >
          <div className="divide-y-2 divide-[var(--bdy-border)]">
            {shows.map((show) => (
              <div
                key={show.code}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 flex-1">
                  <div className="bdy-mono flex flex-wrap items-center gap-2 text-[10.5px] font-bold text-[var(--bdy-ink-muted)]">
                    <span className="text-[var(--bdy-cobalt-text)]">{show.code}</span>
                    <span>·</span>
                    <span>{show.passes}</span>
                  </div>
                  <div className="bdy-display mt-0.5 text-sm font-black text-[var(--bdy-ink)] uppercase sm:text-base">
                    {isZh ? show.zh : show.en}
                  </div>
                </div>
                <BdyBadge tone={show.tone}>{show.status}</BdyBadge>
              </div>
            ))}
          </div>
        </BdyGalleryFrame>
      </div>
    </div>
  );
}
