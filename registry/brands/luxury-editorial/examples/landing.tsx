import * as React from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Calendar, MapPin } from "lucide-react";
import {
  LuxuryButton,
  LuxuryCrestMark,
  LuxuryDoubleRule,
  LuxuryDropCap,
  LuxuryEditorialPlate,
  LuxuryIcon,
  LuxuryPullQuote,
  LuxurySegmentedRail,
  LuxurySmallCapsTag,
  type LuxuryPlateKind,
} from "../primitives";

type LandingLocale = "zh" | "en";
type IssueKey = "42" | "41" | "40";

interface IssueEdition {
  key: IssueKey;
  roman: string;
  season: { zh: string; en: string };
  kicker: { zh: string; en: string };
  title: { zh: string; en: string };
  deck: { zh: string; en: string };
  leadChar: { zh: string; en: string };
  leadBody: { zh: string; en: string };
  plate: LuxuryPlateKind;
  plateCaption: { zh: string; en: string };
  pages: string;
  price: string;
}

const ISSUES: Record<IssueKey, IssueEdition> = {
  "42": {
    key: "42",
    roman: "XLII",
    season: { zh: "秋冬双刊 · 2026", en: "AUTUMN / WINTER · 2026" },
    kicker: { zh: "封面专题 · 建筑与静默", en: "COVER DOSSIER · ARCHITECTURE & SILENCE" },
    title: {
      zh: "洞石与真丝：在慢时间里重建比例之美",
      en: "Travertine & Silk: Rebuilding Proportion in Slow Time",
    },
    deck: {
      zh: "从米兰古典柱廊到巴黎立体剪裁工坊，探讨当代高定空间如何以克制留白对抗视觉喧嚣。",
      en: "From Milanese stone arcades to Parisian bias-cut salons, how restrained architecture resists visual haste.",
    },
    leadChar: { zh: "光", en: "L" },
    leadBody: {
      zh: "线穿过十二米高的洞石柱廊，在暖象牙色墙面上切割出一道缓慢移动的垂直标线。真正的建筑从不急于自我解释，正如手工缝制的羊绒大衣只在静默行走时显现其内部结构。",
      en: "ight slips across twelve-meter travertine piers, drafting a slow plumb line over warm ivory plaster. Enduring architecture never hurries to explain itself, just as hand-basted tailoring reveals its poise only in quiet motion.",
    },
    plate: "colonnade",
    plateCaption: {
      zh: "图版 I — 米兰布雷拉拱廊晨光比例速写，220gsm 档案棉纸凹印",
      en: "Plate I — Brera arcade daylight study, intaglio press on 220gsm cotton rag",
    },
    pages: "248 PP",
    price: "€38 / ¥290",
  },
  "41": {
    key: "41",
    roman: "XLI",
    season: { zh: "春夏特刊 · 2026", en: "SPRING / SUMMER · 2026" },
    kicker: { zh: "封面专题 · 织物建筑学", en: "COVER DOSSIER · TECTONICS OF DRAPERY" },
    title: {
      zh: "斜裁的重力：没有衬垫的雕塑廓形",
      en: "The Gravity of Bias Cut: Sculptural Form Without Padding",
    },
    deck: {
      zh: "重访二十世纪三十年代巴黎高定档案，拆解单幅真丝在垂坠间生成的自然几何折线。",
      en: "Revisiting 1930s couture archives to trace how single-panel silk finds pure geometry through gravity alone.",
    },
    leadChar: { zh: "织", en: "W" },
    leadBody: {
      zh: "物在离开裁剪台的那一刻才真正苏醒。沿着四十五度斜纹落剪的生丝，无需任何钢骨支撑，便能顺应人体肩线垂落成近似古典雕像衣褶的建筑曲线。",
      en: "oven silk awakens the instant it leaves the cutting table. Released on a forty-five-degree bias, a single sheet settles along the shoulder like fluted drapery carved from marble.",
    },
    plate: "drapery",
    plateCaption: {
      zh: "图版 II — 巴黎工坊斜裁真丝垂坠折线研究，香槟金基准标尺",
      en: "Plate II — Bias-cut silk fold study, Champagne Gold plumb axis",
    },
    pages: "232 PP",
    price: "€36 / ¥280",
  },
  "40": {
    key: "40",
    roman: "XL",
    season: { zh: "年度典藏 · 2025", en: "WINTER MONOGRAPH · 2025" },
    kicker: { zh: "封面专题 · 静物与基座", en: "COVER DOSSIER · VESSEL & PLINTH" },
    title: {
      zh: "石阶、圆窗与私人收藏室的尺度",
      en: "Stair, Oculus, and the Measure of a Private Gallery",
    },
    deck: {
      zh: "走入六座未对外开放的欧洲私人建筑图书馆，记录光影、石灰石与珍本画册之间的静默对话。",
      en: "Inside six private European architectural libraries where limestone, daylight, and sewn folios converse in hush.",
    },
    leadChar: { zh: "尺", en: "S" },
    leadBody: {
      zh: "度决定一座空间的呼吸频率。当阶梯踏面以精确的黄金分割向上折转，圆窗倾泻而下的冷白漫射光便成为收藏室里唯一无需开关的照明器具。",
      en: "cale governs the cadence of a room. When limestone risers turn upward on a measured ratio, diffuse daylight from a single oculus becomes the only illumination the archive requires.",
    },
    plate: "staircase",
    plateCaption: {
      zh: "图版 IV — 现代主义螺旋阶梯与圆窗透视立面，限量典藏辑",
      en: "Plate IV — Modernist stair elevation and oculus study, Collector Issue",
    },
    pages: "264 PP",
    price: "€42 / ¥320",
  },
};

interface DispatchItem {
  id: string;
  section: { zh: string; en: string };
  title: { zh: string; en: string };
  excerpt: { zh: string; en: string };
  detail: { zh: string; en: string };
  author: { zh: string; en: string };
  plate: LuxuryPlateKind;
  folio: string;
}

const DISPATCHES: DispatchItem[] = [
  {
    id: "d-01",
    section: { zh: "建筑纪行", en: "ARCHITECTURE" },
    title: {
      zh: "维琴察灰石与当代无柱展厅的边界",
      en: "Vicenza Limestone & the Column-Free Gallery",
    },
    excerpt: {
      zh: "以单一矿脉石材包裹十二米跨度天花，消除视觉缝隙，让空间退居作品之后。",
      en: "Wrapping a twelve-meter span in single-quarry stone lets the room recede cleanly behind its holdings.",
    },
    detail: {
      zh: "本文随建筑师走访意大利北部采石场，完整收录 14 幅无饰面灰石接缝剖面图与室内照度实测表（180–240 lux）。",
      en: "Includes 14 dry-joint limestone section drawings and measured museum daylight tables calibrated between 180 and 240 lux.",
    },
    author: { zh: "林砚秋 · 米兰通讯", en: "Elena Moretti · Milan" },
    plate: "plinth",
    folio: "P. 044",
  },
  {
    id: "d-02",
    section: { zh: "高定手艺", en: "ATELIER CRAFT" },
    title: {
      zh: "手工锁眼、丝线张力与西装驳头的弧度",
      en: "Hand-Rolled Lapels & Silk Buttonhole Tension",
    },
    excerpt: {
      zh: "八小时一粒的真丝手工扣眼，藏在只有穿着者指尖才能察觉的微米厚度里。",
      en: "Eight hours of silk twist work survive in a millimeter ridge known solely to the wearer's fingertips.",
    },
    detail: {
      zh: "在巴黎第八区一间三代传承的裁缝工坊内，记录马尾衬、手工纳驳与冷蒸汽定型的全部七道传统工序。",
      en: "Documented across seven unhurried tailoring stages—horsehair canvas, pad-stitching, and cold-steam shaping.",
    },
    author: { zh: "周明远 · 巴黎通讯", en: "Henri Delacroix · Paris" },
    plate: "drapery",
    folio: "P. 096",
  },
  {
    id: "d-03",
    section: { zh: "器物专论", en: "OBJECT MONOGRAPH" },
    title: {
      zh: "植物标本铜版画与二十世纪纸张档案",
      en: "Botanical Engravings & Twentieth-Century Rag Paper",
    },
    excerpt: {
      zh: "在无酸纯棉纸上印制单色铜版线稿，百年后依然保持温润象牙色泽与清晰墨缘。",
      en: "Fine copperplate engravings pulled on acid-free cotton rag hold warm ivory luster and crisp ink edges for a century.",
    },
    detail: {
      zh: "对比四种欧洲传统手工造纸厂的纤维长度与吸墨曲线，揭示为何大开本季刊始终坚持 220gsm 无涂布棉纸。",
      en: "Compares fiber length and ink absorption across four historic European paper mills explaining the 220gsm uncoated standard.",
    },
    author: { zh: "沈清欢 · 伦敦通讯", en: "Clara Lindholm · London" },
    plate: "botanical",
    folio: "P. 158",
  },
];

const SALON_EVENTS = [
  {
    date: "14 NOV",
    city: { zh: "米兰 · 布雷拉沙龙", en: "MILAN · BRERA SALON" },
    title: { zh: "第四十二辑纸质首发与铜版原稿预展", en: "Issue XLII Print Launch & Engraving Preview" },
    status: { zh: "会员受邀", en: "PATRON RSVP" },
  },
  {
    date: "28 NOV",
    city: { zh: "巴黎 · 左岸书室", en: "PARIS · RIVE GAUCHE" },
    title: { zh: "高定立体剪裁档案对谈：垂坠与留白", en: "Atelier Dialogue: Gravity, Drapery & Silence" },
    status: { zh: "席位紧张", en: "LIMITED" },
  },
  {
    date: "12 DEC",
    city: { zh: "上海 · 外滩阅览室", en: "SHANGHAI · BUND READING ROOM" },
    title: { zh: "冬季建筑专著展与限量藏书票压印", en: "Winter Monograph Salon & Ex-Libris Pressing" },
    status: { zh: "开放预约", en: "OPEN" },
  },
];

export default function LuxuryEditorialLanding({
  locale = "zh",
}: {
  locale?: LandingLocale;
}) {
  const isZh = locale === "zh";
  const [issueKey, setIssueKey] = React.useState<IssueKey>("42");
  const [expandedDispatch, setExpandedDispatch] = React.useState<string>("d-01");
  const [rsvpIndex, setRsvpIndex] = React.useState<number | null>(null);

  const issue = ISSUES[issueKey];

  return (
    <div className="lux-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-5 py-10 sm:px-8 sm:py-14">
        {/* ================================================================
         * 1. Broadsheet Double-Rule Masthead
         * ================================================================ */}
        <header className="mb-16">
          {/* Top Metadata Strip */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--lux-ink-muted)]">
            <span className="lux-smallcaps">
              {isZh ? "巴黎 · 米兰 · 上海 · 季刊" : "PARIS · MILAN · SHANGHAI · QUARTERLY"}
            </span>
            <span className="lux-mono">
              NO. {issue.key} · VOL. {issue.roman} · {issue.pages}
            </span>
            <span className="lux-smallcaps text-[var(--lux-gold-text)]">
              {isZh ? issue.season.zh : issue.season.en}
            </span>
          </div>

          <LuxuryDoubleRule variant="classic" />

          {/* Monumental Broadsheet Title */}
          <div className="py-7 text-center sm:py-9">
            <div className="mb-2 inline-flex items-center justify-center gap-3">
              <LuxuryCrestMark className="h-6 w-6" />
              <span className="lux-smallcaps text-[var(--lux-bordeaux-text)]">
                {isZh ? "建筑 · 高定 · 馆藏评论" : "ARCHITECTURE · COUTURE · MONOGRAPH"}
              </span>
            </div>
            <h1 className="lux-serif text-[clamp(2.5rem,7.5vw,5.25rem)] leading-[0.98] font-normal tracking-[0.12em] uppercase text-[var(--lux-ink)]">
              MAISON FOLIO
            </h1>
            <p className="lux-serif-italic mt-2 text-base text-[var(--lux-ink-muted)]">
              {isZh
                ? "为静默空间、永恒廓形与手工印制书页而设的国际评论季刊"
                : "An international quarterly of quiet architecture, atelier tailoring, and printed matter"}
            </p>
          </div>

          <div
            style={{ borderColor: "var(--lux-rule-subtle)" }}
            className="flex flex-wrap items-center justify-between gap-4 border-t border-b py-3"
          >
            <LuxurySegmentedRail
              value={issueKey}
              onChange={(v) => setIssueKey(v)}
              options={[
                { value: "42", numeral: "XLII", label: isZh ? "洞石与真丝" : "Travertine & Silk" },
                { value: "41", numeral: "XLI", label: isZh ? "斜裁重力" : "Bias Cut" },
                { value: "40", numeral: "XL", label: isZh ? "石阶与圆窗" : "Stair & Oculus" },
              ]}
            />
            <div className="flex items-center gap-3">
              <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
                {issue.price}
              </span>
              <LuxurySmallCapsTag tone="gold">
                {isZh ? "220GSM 棉纸版" : "220GSM RAG"}
              </LuxurySmallCapsTag>
            </div>
          </div>
        </header>

        {/* ================================================================
         * 2. Cover Story Hero (Generous 64px+ Breathing Room)
         * ================================================================ */}
        <section key={issue.key} className="lux-velvet-fade mb-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-0">
            {/* Editorial Lead Copy Column */}
            <div
              style={{ borderColor: "var(--lux-rule-subtle)" }}
              className="min-w-0 lg:col-span-7 lg:border-r lg:pr-10"
            >
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <LuxurySmallCapsTag tone="bordeaux">
                  {isZh ? `第 ${issue.key} 辑封面` : `ISSUE ${issue.key} COVER`}
                </LuxurySmallCapsTag>
                <span className="lux-smallcaps text-[var(--lux-gold-text)]">
                  {isZh ? issue.kicker.zh : issue.kicker.en}
                </span>
              </div>

              <h2 className="lux-serif text-[clamp(2rem,4.6vw,3.65rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--lux-ink)]">
                {isZh ? issue.title.zh : issue.title.en}
              </h2>

              <p className="lux-serif-italic mt-5 max-w-[54ch] text-lg leading-[1.6] text-[var(--lux-ink-muted)] sm:text-xl">
                {isZh ? issue.deck.zh : issue.deck.en}
              </p>

              <div
                style={{ borderColor: "var(--lux-rule-subtle)" }}
                className="my-8 border-t pt-8"
              >
                <LuxuryDropCap
                  leadChar={isZh ? issue.leadChar.zh : issue.leadChar.en}
                  variant="classical"
                  className="max-w-[60ch]"
                >
                  {isZh ? issue.leadBody.zh : issue.leadBody.en}
                </LuxuryDropCap>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <LuxuryButton
                  variant="obsidian"
                  onClick={() => setExpandedDispatch("d-01")}
                >
                  <LuxuryIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "阅读封面特稿" : "Read Cover Dossier"}</span>
                </LuxuryButton>
                <LuxuryButton
                  variant="outline"
                  onClick={() => setIssueKey(issueKey === "42" ? "41" : issueKey === "41" ? "40" : "42")}
                >
                  <span>{isZh ? "翻阅往期特刊" : "Turn to Next Issue"}</span>
                  <LuxuryIcon icon={ArrowRight} size="xs" />
                </LuxuryButton>
              </div>
            </div>

            {/* Cover Plate Column */}
            <div className="min-w-0 lg:col-span-5 lg:pl-10">
              <LuxuryEditorialPlate
                kind={issue.plate}
                aspect="portrait"
                plateCode={`FOLIO ${issue.roman}`}
              />
              <div
                style={{ borderColor: "var(--lux-rule-subtle)" }}
                className="mt-4 border-t pt-3"
              >
                <div className="lux-smallcaps text-[10px] text-[var(--lux-gold-text)]">
                  {isZh ? "封面铜版图注" : "COVER PLATE CAPTION"}
                </div>
                <p className="lux-serif-italic mt-1 text-sm leading-relaxed text-[var(--lux-ink-muted)]">
                  {isZh ? issue.plateCaption.zh : issue.plateCaption.en}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 3. Multi-Column Broadsheet Dispatches (Vertical Hairline Dividers)
         * ================================================================ */}
        <section className="mb-20">
          <LuxuryDoubleRule variant="gold" className="mb-6" />

          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="lux-smallcaps text-[var(--lux-gold-text)]">
                {isZh ? "本辑专栏 · 三栏大开本通讯" : "QUARTERLY DISPATCHES · THREE-COLUMN BROADSHEET"}
              </span>
              <h2 className="lux-serif mt-1 text-2xl font-normal sm:text-3xl">
                {isZh ? "建筑、裁缝与典藏器物" : "Architecture, Tailoring & Printed Objects"}
              </h2>
            </div>
            <span className="lux-serif-italic text-sm text-[var(--lux-ink-muted)]">
              {isZh ? "点击任意专栏展开馆藏摘录" : "Select any column to inspect archival notes"}
            </span>
          </div>

          <div
            style={{ borderColor: "var(--lux-rule-subtle)" }}
            className="grid grid-cols-1 border-t border-b md:grid-cols-3"
          >
            {DISPATCHES.map((item, idx) => {
              const active = expandedDispatch === item.id;
              return (
                <article
                  key={item.id}
                  style={{
                    borderColor: "var(--lux-rule-subtle)",
                    backgroundColor: active ? "var(--lux-bg-surface)" : "transparent",
                  }}
                  className={[
                    "lux-velvet-transition min-w-0 p-6 sm:p-7",
                    idx > 0 ? "border-t md:border-t-0 md:border-l" : "",
                  ].join(" ")}
                >
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="lux-smallcaps text-[10px] text-[var(--lux-bordeaux-text)]">
                      {isZh ? item.section.zh : item.section.en}
                    </span>
                    <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
                      {item.folio}
                    </span>
                  </div>

                  <LuxuryEditorialPlate
                    kind={item.plate}
                    aspect="landscape"
                    className="mb-5"
                  />

                  <h3 className="lux-serif text-xl leading-[1.28] font-normal text-[var(--lux-ink)]">
                    {isZh ? item.title.zh : item.title.en}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.8] text-[var(--lux-ink-secondary)]">
                    {isZh ? item.excerpt.zh : item.excerpt.en}
                  </p>

                  {active ? (
                    <div
                      style={{ borderColor: "var(--lux-gold)" }}
                      className="lux-velvet-fade mt-4 border-l-2 pl-3 text-xs leading-[1.75] text-[var(--lux-ink-muted)]"
                    >
                      {isZh ? item.detail.zh : item.detail.en}
                    </div>
                  ) : null}

                  <div
                    style={{ borderColor: "var(--lux-rule-faint)" }}
                    className="mt-5 flex items-center justify-between gap-2 border-t pt-4"
                  >
                    <span className="lux-serif-italic text-xs text-[var(--lux-ink-muted)]">
                      {isZh ? item.author.zh : item.author.en}
                    </span>
                    <button
                      type="button"
                      onClick={() => setExpandedDispatch(item.id)}
                      className="lux-velvet-transition lux-smallcaps inline-flex cursor-pointer items-center gap-1 text-[10px] text-[var(--lux-ink)] hover:text-[var(--lux-gold-text)]"
                    >
                      <span>{active ? (isZh ? "已展开" : "OPEN") : isZh ? "摘录" : "NOTE"}</span>
                      <LuxuryIcon icon={ArrowUpRight} size="xs" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* ================================================================
         * 4. Pull-Quote & Salon Calendar Strip
         * ================================================================ */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <span className="lux-smallcaps text-[var(--lux-gold-text)]">
              {isZh ? "编者宣言" : "PUBLISHER'S NOTE"}
            </span>
            <LuxuryPullQuote
              quote={
                isZh
                  ? "每一辑季刊仅印制两千册。我们相信缓慢的版面呼吸，足以让值得留存的造物被重新看见。"
                  : "Two thousand numbered copies per season. We trust quiet margins to restore sight to enduring craft."
              }
              attribution={isZh ? "MAISON FOLIO · 创刊十周年" : "MAISON FOLIO · TENTH YEAR"}
            />
          </div>

          <div className="min-w-0 lg:col-span-7">
            <div className="mb-5 flex items-center justify-between gap-2">
              <span className="lux-smallcaps text-[var(--lux-gold-text)]">
                {isZh ? "沙龙与预展日程" : "AUTUMN SALON CALENDAR"}
              </span>
              <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
                2026 · PRIVATE INVITATION
              </span>
            </div>

            <div
              style={{ borderColor: "var(--lux-rule-subtle)" }}
              className="divide-y border-t border-b"
            >
              {SALON_EVENTS.map((ev, idx) => {
                const reserved = rsvpIndex === idx;
                return (
                  <div
                    key={ev.date}
                    style={{ borderColor: "var(--lux-rule-faint)" }}
                    className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="min-w-0 sm:col-span-3">
                      <div className="flex items-center gap-1.5 text-xs text-[var(--lux-ink)]">
                        <LuxuryIcon icon={Calendar} size="xs" className="text-[var(--lux-gold-text)]" />
                        <span className="lux-mono">{ev.date}</span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] text-[var(--lux-ink-muted)]">
                        <LuxuryIcon icon={MapPin} size="xs" />
                        <span>{isZh ? ev.city.zh : ev.city.en}</span>
                      </div>
                    </div>
                    <div className="min-w-0 sm:col-span-6">
                      <div className="lux-serif text-base text-[var(--lux-ink)]">
                        {isZh ? ev.title.zh : ev.title.en}
                      </div>
                    </div>
                    <div className="min-w-0 sm:col-span-3 sm:text-right">
                      <LuxuryButton
                        size="sm"
                        variant={reserved ? "bordeaux" : "outline"}
                        onClick={() => setRsvpIndex(reserved ? null : idx)}
                      >
                        <span>
                          {reserved
                            ? isZh
                              ? "已登记席位"
                              : "RSVP Noted"
                            : isZh
                              ? ev.status.zh
                              : ev.status.en}
                        </span>
                      </LuxuryButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
