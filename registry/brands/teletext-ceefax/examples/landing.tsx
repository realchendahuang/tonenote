import { Antenna, CloudSun, Flame, Newspaper, Subtitles, TrendingUp, Tv } from "lucide-react";
import * as React from "react";
import {
  TtxBadge,
  TtxButton,
  TtxFastextBar,
  TtxHeaderBar,
  TtxIcon,
  TtxMosaicBanner,
  TtxPixelWeatherMap,
  type TtxLocale,
} from "../primitives";

interface IndexEntry {
  page: string;
  section: { zh: string; en: string };
  tease: { zh: string; en: string };
  tone: "yellow" | "cyan" | "green" | "magenta" | "red";
}

const MAIN_INDEX: IndexEntry[] = [
  {
    page: "101",
    section: { zh: "头条新闻 HEADLINES", en: "BREAKING NEWS" },
    tease: { zh: "跨海海底光缆主干完成全线扩容", en: "SUBSEA TELECOM TRUNK EXPANSION COMPLETE" },
    tone: "red",
  },
  {
    page: "200",
    section: { zh: "金融股市 CITY MARKETS", en: "CITY & MARKETS" },
    tease: { zh: "伦敦金属与科技板块尾盘走强 +1.4%", en: "FT-INDEX & TECH LEDGERS ADVANCE +1.4%" },
    tone: "green",
  },
  {
    page: "300",
    section: { zh: "体育赛果 SPORT", en: "SPORT SCORES" },
    tease: { zh: "甲级联赛周六快报：北城 2-1 险胜", en: "DIVISION ONE FULL-TIME: NORTH CITY 2-1" },
    tone: "cyan",
  },
  {
    page: "400",
    section: { zh: "区域气象 WEATHER", en: "REGIONAL WEATHER" },
    tease: { zh: "东南区晴朗 15C · 苏格兰阵雨", en: "SOUTH EAST FAIR 15C · NORTHERN SHOWERS" },
    tone: "cyan",
  },
  {
    page: "500",
    section: { zh: "晚间电视指南 TV GUIDE", en: "EVENING TV GUIDE" },
    tease: {
      zh: "20:00 微机实验室 · 21:30 星空纪录片",
      en: "20:00 MICRO LAB · 21:30 COSMOS SPECIAL",
    },
    tone: "magenta",
  },
  {
    page: "888",
    section: { zh: "实时隐藏字幕 SUBTITLES", en: "LIVE SUBTITLES" },
    tease: { zh: "第 1 频道全天候实时听障字幕服务", en: "CHANNEL 1 LIVE CLOSED-CAPTION CARRIER" },
    tone: "yellow",
  },
];

const FEATURED_PAGES: Record<
  string,
  {
    title: { zh: string; en: string };
    bannerTone: "blue" | "red" | "green" | "magenta";
    lead: { zh: string; en: string };
    bullets: Array<{ zh: string; en: string }>;
  }
> = {
  "100": {
    title: { zh: "P100 电文广播 800 主索引", en: "P100 TELEFAX 800 MAIN INDEX" },
    bannerTone: "blue",
    lead: {
      zh: "欢迎收看电文广播 800：通过场消隐信号全天候播发 8 色新闻、金融、体育、气象与字幕服务。",
      en: "WELCOME TO TELEFAX 800: 24-HOUR 8-COLOR BROADCAST NEWS, CITY QUOTES, SPORT, WEATHER & P888 SUBTITLES.",
    },
    bullets: [
      {
        zh: "输入任意三位页码（100–888）或点击底部四色 Fastext 遥控键直达",
        en: "KEY IN ANY 3-DIGIT PAGE (100-888) OR USE THE 4-COLOR FASTEXT FOOTER KEYS",
      },
      {
        zh: "全站严格遵循 40 列等宽网格与高对比度 8 色电文视觉规范",
        en: "STRICT 40-COLUMN CHARACTER-CELL GRID WITH AA-CALIBRATED 8-COLOR BROADCAST PALETTE",
      },
    ],
  },
  "101": {
    title: { zh: "P101 突发新闻快报", en: "P101 BREAKING NEWS FLASH" },
    bannerTone: "red",
    lead: {
      zh: "跨海峡高速光纤试验链路顺利贯通，夜间广播电文传输速率提升三倍。",
      en: "CROSS-CHANNEL OPTICAL TRUNK GOES LIVE, TRIPLING OVERNIGHT BROADCAST TELETEXT CAROUSEL SPEED.",
    },
    bullets: [
      {
        zh: "伦敦、曼彻斯特与爱丁堡三大发射台同步完成 50Hz 信号升级",
        en: "LONDON, MANCHESTER & EDINBURGH TRANSMITTERS COMPLETE 50HZ VBI UPGRADE",
      },
      {
        zh: "观众可使用旧式解码器无缝接收 P100–P888 全部频道杂志",
        en: "EXISTING HOME DECODERS RECEIVE FULL P100-P888 MAGAZINE WITHOUT HARDWARE CHANGES",
      },
    ],
  },
  "200": {
    title: { zh: "P200 金融与城市行情", en: "P200 CITY & MARKETS DESK" },
    bannerTone: "green",
    lead: {
      zh: "尾盘买盘活跃：综合指数收报 2,842.6 (+38.4)，英镑兑美元报 1.2740。",
      en: "LATE SESSION RALLY: COMPOSITE INDEX CLOSES 2,842.6 (+38.4); GBP/USD STEADY AT 1.2740.",
    },
    bullets: [
      {
        zh: "微电子与广播工程股领涨 +2.9%，成交额创季度新高",
        en: "MICROELECTRONICS & BROADCAST ENGINEERING LEAD GAINERS AT +2.9%",
      },
      {
        zh: "国债十年期收益率微降至 4.28%，市场消化央行季报",
        en: "10Y GILT BENCHMARK EASES TO 4.28% AFTER QUARTERLY BULLETIN",
      },
    ],
  },
  "400": {
    title: { zh: "P400 全国区块像素气象", en: "P400 REGIONAL PIXEL WEATHER" },
    bannerTone: "blue",
    lead: {
      zh: "高气压脊控制东南部，伦敦 15C 晴朗微风；苏格兰与北爱尔兰午后有短时阵雨。",
      en: "HIGH PRESSURE RIDGE KEEPS SOUTH EAST FAIR AT 15C; SCATTERED AFTERNOON SHOWERS IN THE NORTH.",
    },
    bullets: [
      {
        zh: "点击下方块状像素地图上的发射区代码查看详细风速与天气展望",
        en: "SELECT ANY STATION BLOCK ON THE PIXEL MAP BELOW FOR WIND & OUTLOOK",
      },
      {
        zh: "海峡航运预警：西南风 4–5 级，能见度良好",
        en: "SHIPPING FORECAST: SW FORCE 4-5, GOOD VISIBILITY ACROSS DOVER STRAIT",
      },
    ],
  },
  "888": {
    title: { zh: "P888 实时听障字幕频道", en: "P888 LIVE SUBTITLES CARRIER" },
    bannerTone: "magenta",
    lead: {
      zh: "正在播发第 1 频道《夜间电子实验室》双语同步字幕，延迟低于 0.4 秒。",
      en: "NOW CAPTIONING CHANNEL 1 'LATE NIGHT MICRO LAB' WITH SUB-0.4S SYNC.",
    },
    bullets: [
      {
        zh: "【主持人】今晚我们将用 64KB 内存实时绘制 2×3 块状马赛克气象图。",
        en: "[HOST] TONIGHT WE DRAW A LIVE 2X3 BLOCK-MOSAIC WEATHER MAP IN 64KB RAM.",
      },
      {
        zh: "【旁白】按黄色键切换回气象台，或输入 100 返回电文主索引。",
        en: "[NARRATOR] PRESS YELLOW FOR WEATHER OR KEY 100 FOR MAIN INDEX.",
      },
    ],
  },
};

export default function TeletextCeefaxLanding({ locale = "zh" }: { locale?: TtxLocale }) {
  const isZh = locale === "zh";
  const [activePage, setActivePage] = React.useState("100");
  const [regionCode, setRegionCode] = React.useState("LDN");

  const jumpTo = (p: string) => {
    setActivePage(FEATURED_PAGES[p] ? p : "100");
  };

  const featured = FEATURED_PAGES[activePage] ?? FEATURED_PAGES["100"];

  return (
    <div className="ttx-root ttx-scanlines min-h-full w-full overflow-x-hidden">
      <TtxHeaderBar
        pageNumber={activePage}
        sectionLabel={isZh ? "电文广播 800" : "TELEFAX 800"}
        onJumpPage={jumpTo}
        locale={locale}
      />

      <main className="mx-auto max-w-6xl space-y-4 p-3 sm:p-5">
        {/* Iconic Double-Height Block-Mosaic Header Banner */}
        <TtxMosaicBanner
          title={isZh ? "电文广播 TELEFAX 800" : "TELEFAX 800 BROADCAST"}
          subtitle={
            isZh
              ? "1980s 欧洲图文电视杂志 · 8 色字符网格 · 场消隐实时更新"
              : "1980S EUROPEAN TELETEXT MAGAZINE · 8-COLOR CELL GRID · LIVE VBI FEED"
          }
          pageCode={`P${activePage}`}
          tone={featured.bannerTone}
        />

        {/* Main 2-Column Broadcast Layout */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Featured Broadcast Page */}
          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="ttx-page-roll min-w-0 space-y-3 border-2 p-4 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <TtxBadge tone="red" flash>
                  <TtxIcon icon={Flame} size="xs" />
                  <span>{isZh ? "广播中 LIVE" : "ON AIR"}</span>
                </TtxBadge>
                <TtxBadge tone="yellow">P{activePage}</TtxBadge>
                <TtxBadge tone="cyan">PAL 40×24</TtxBadge>
              </div>
              <span className="ttx-mono text-[11px] font-bold text-[var(--ttx-green)]">
                CH 01 · CAROUSEL 1/1
              </span>
            </div>

            <h1 className="ttx-pixel text-xl leading-snug font-bold text-[var(--ttx-yellow)] sm:text-2xl">
              {isZh ? featured.title.zh : featured.title.en}
            </h1>

            <p className="ttx-mono text-xs leading-relaxed font-semibold text-[var(--ttx-ink)] sm:text-sm">
              {isZh ? featured.lead.zh : featured.lead.en}
            </p>

            <div className="space-y-2 pt-1">
              {featured.bullets.map((b, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: "var(--ttx-bg-elevated)",
                    borderColor: "var(--ttx-rule)",
                  }}
                  className="ttx-mono flex items-start gap-2 border-l-4 border-l-[var(--ttx-cyan-fill)] px-3 py-2 text-xs text-[var(--ttx-ink-secondary)]"
                >
                  <span className="font-bold text-[var(--ttx-yellow)]">&gt;</span>
                  <span>{isZh ? b.zh : b.en}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <TtxButton variant="yellow" onClick={() => jumpTo("101")}>
                <TtxIcon icon={Newspaper} size="xs" />
                <span>{isZh ? "阅读 P101 头条" : "READ P101 NEWS"}</span>
              </TtxButton>
              <TtxButton variant="green" onClick={() => jumpTo("200")}>
                <TtxIcon icon={TrendingUp} size="xs" />
                <span>{isZh ? "查看 P200 行情" : "OPEN P200 CITY"}</span>
              </TtxButton>
              <TtxButton variant="cyan" onClick={() => jumpTo("400")}>
                <TtxIcon icon={CloudSun} size="xs" />
                <span>{isZh ? "P400 气象图" : "P400 WEATHER"}</span>
              </TtxButton>
            </div>
          </section>

          {/* Right: Classic Numbered Cyan Page Directory */}
          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="min-w-0 border-2 p-4 lg:col-span-5"
          >
            <div className="mb-3 flex items-center justify-between gap-2 border-b-2 border-[var(--ttx-rule)] pb-2">
              <span className="ttx-pixel text-xs font-bold text-[var(--ttx-yellow)]">
                {isZh ? "频道杂志目录 INDEX" : "MAGAZINE INDEX"}
              </span>
              <span className="ttx-mono text-[10px] font-bold text-[var(--ttx-cyan)]">
                P100 — P888
              </span>
            </div>

            <div className="divide-y divide-[var(--ttx-rule)]">
              {MAIN_INDEX.map((entry) => {
                const isActive = activePage === entry.page;
                return (
                  <button
                    key={entry.page}
                    type="button"
                    onClick={() => jumpTo(entry.page)}
                    style={{
                      backgroundColor: isActive ? "var(--ttx-blue-soft)" : undefined,
                    }}
                    className="ttx-step flex w-full cursor-pointer items-start justify-between gap-2 px-2 py-2 text-left hover:bg-[var(--ttx-bg-elevated)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ttx-yellow)]"
                  >
                    <div className="min-w-0">
                      <div className="ttx-mono text-xs font-bold text-[var(--ttx-cyan)]">
                        {isZh ? entry.section.zh : entry.section.en}
                      </div>
                      <div className="ttx-mono mt-0.5 truncate text-[11px] text-[var(--ttx-ink-secondary)]">
                        {isZh ? entry.tease.zh : entry.tease.en}
                      </div>
                    </div>
                    <TtxBadge tone={isActive ? "yellow" : entry.tone} className="shrink-0">
                      {entry.page}
                    </TtxBadge>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Lower Broadcast Strip: Pixel Weather + Live City Strip */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="min-w-0 space-y-2.5 border-2 p-4 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="ttx-pixel text-xs font-bold text-[var(--ttx-yellow)]">
                {isZh ? "P400 块状马赛克气象速报" : "P400 PIXEL-MOSAIC WEATHER"}
              </span>
              <TtxBadge tone="cyan">{regionCode}</TtxBadge>
            </div>
            <TtxPixelWeatherMap
              selectedCode={regionCode}
              onSelectRegion={(r) => setRegionCode(r.code)}
              locale={locale}
            />
          </section>

          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="min-w-0 space-y-3 border-2 p-4 lg:col-span-5"
          >
            <div className="ttx-pixel flex items-center justify-between text-xs font-bold text-[var(--ttx-green)]">
              <span>{isZh ? "P200 金融与电文状态" : "P200 CITY & SIGNAL"}</span>
              <TtxIcon icon={Antenna} size="sm" />
            </div>

            <div className="ttx-mono divide-y divide-[var(--ttx-rule)] border-2 border-[var(--ttx-rule)] bg-[var(--ttx-bg-elevated)] text-xs">
              {[
                { sym: "FT-100", val: "2,842.6", chg: "+38.4", up: true },
                { sym: "GBP/USD", val: "1.2740", chg: "+0.003", up: true },
                { sym: "GOLD OZ", val: "418.50", chg: "+4.20", up: true },
                { sym: "BRENT", val: "18.92", chg: "-0.34", up: false },
              ].map((q) => (
                <div key={q.sym} className="flex items-center justify-between px-3 py-2 font-bold">
                  <span className="text-[var(--ttx-cyan)]">{q.sym}</span>
                  <span className="text-[var(--ttx-ink)]">{q.val}</span>
                  <span className={q.up ? "text-[var(--ttx-green)]" : "text-[var(--ttx-red)]"}>
                    {q.chg}
                  </span>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--ttx-bg)",
                borderColor: "var(--ttx-magenta-fill)",
              }}
              className="ttx-mono space-y-1 border-2 p-3 text-[11px]"
            >
              <div className="flex items-center gap-1.5 font-bold text-[var(--ttx-magenta)]">
                <TtxIcon icon={Subtitles} size="xs" />
                <span>P888 {isZh ? "字幕服务已就绪" : "SUBTITLES READY"}</span>
              </div>
              <p className="text-[var(--ttx-ink-secondary)]">
                {isZh
                  ? "按底部蓝色键立即调出实时隐藏字幕，支持 40 列高对比度黑底黄字显示。"
                  : "Press BLUE below for instant live closed captions on pure black ground."}
              </p>
            </div>
          </section>
        </div>

        {/* Classic 4-Color Fastext Remote Control Footer */}
        <TtxFastextBar
          red={{
            label: isZh ? "头条新闻" : "HEADLINES",
            page: "101",
            onClick: () => jumpTo("101"),
          }}
          green={{
            label: isZh ? "金融行情" : "CITY DESK",
            page: "200",
            onClick: () => jumpTo("200"),
          }}
          yellow={{
            label: isZh ? "区域气象" : "WEATHER",
            page: "400",
            onClick: () => jumpTo("400"),
          }}
          blue={{
            label: isZh ? "实时字幕" : "SUBTITLES",
            page: "888",
            onClick: () => jumpTo("888"),
          }}
        />

        <footer className="ttx-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--ttx-ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <TtxIcon icon={Tv} size="xs" className="text-[var(--ttx-yellow)]" />
            <span>TELEFAX 800 · TN-BRAND-074 · WST LEVEL 1.5</span>
          </span>
          <span>{isZh ? "虚构电文广播示例 · 无外部流依赖" : "CLEAN-ROOM BROADCAST STUDY"}</span>
        </footer>
      </main>
    </div>
  );
}
