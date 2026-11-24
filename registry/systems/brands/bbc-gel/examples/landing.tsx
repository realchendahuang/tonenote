import {
  ArrowRight,
  Bookmark,
  Captions,
  Clock,
  Headphones,
  Pause,
  Play,
  Radio,
  TrendingUp,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  GEL_CHANNELS,
  GelButton,
  GelCard,
  type GelChannelId,
  GelLiveBadge,
  GelServiceTag,
  MeridianMark,
} from "../primitives";

interface NewsStory {
  id: string;
  channel: GelChannelId;
  time: string;
  region: { zh: string; en: string };
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  isLive?: boolean;
  readMin: number;
}

const STORIES: NewsStory[] = [
  {
    id: "st-1",
    channel: "news",
    time: "14:32 GMT",
    region: { zh: "欧洲能源观察", en: "Europe Energy Desk" },
    title: {
      zh: "北海跨国海上电网签署互联协议，覆盖六国 4,200 万户家庭",
      en: "North Sea offshore grid pact links six nations serving 42 million homes",
    },
    summary: {
      zh: "多国能源部长在鹿特丹签署十年期高压直流并网标准，预计将冬季风电弃风率压降至 4% 以下。",
      en: "Ministers signed a decade-long HVDC interconnect standard in Rotterdam aimed at cutting winter wind curtailment below 4%.",
    },
    isLive: true,
    readMin: 4,
  },
  {
    id: "st-2",
    channel: "sport",
    time: "14:18 GMT",
    region: { zh: "田径世锦赛", en: "World Athletics" },
    title: {
      zh: "女子 1500 米预赛连破赛会纪录，决赛今夜 20:00 现场直播",
      en: "Championship record falls twice in 1500m heats ahead of 20:00 final",
    },
    summary: {
      zh: "三位年轻选手在湿冷逆风条件下跑进 3 分 56 秒大关，子午体育台提供双语解说与多机位字幕。",
      en: "Three qualifiers dipped under 3:56 despite damp headwinds; Meridian Sport carries live bilingual commentary and captions.",
    },
    readMin: 3,
  },
  {
    id: "st-3",
    channel: "world",
    time: "13:55 GMT",
    region: { zh: "亚太连线", en: "Asia-Pacific Wire" },
    title: {
      zh: "环太平洋深海海啸预警浮标完成新一代低轨卫星链路升级",
      en: "Pacific tsunami warning buoys complete low-earth satellite relay upgrade",
    },
    summary: {
      zh: "新链路将震后首报延迟缩短至 42 秒以内，并向沿岸 19 个公共广播电台同步推送警报。",
      en: "Upgraded relays trim first-alert latency under 42 seconds, pushing synchronized bulletins to 19 coastal public broadcasters.",
    },
    readMin: 5,
  },
  {
    id: "st-4",
    channel: "science",
    time: "13:24 GMT",
    region: { zh: "极地科考", en: "Polar Research" },
    title: {
      zh: "自主冰下潜航器首次绘制南极冰架底部 120 公里融水河道图谱",
      en: "Autonomous under-ice glider maps 120km meltwater channel beneath Antarctic shelf",
    },
    summary: {
      zh: "高分辨率声呐数据为全球海平面上升预测模型补齐了关键热交换边界参数。",
      en: "High-resolution sonar scans supply crucial basal heat-exchange measurements for sea-level rise models.",
    },
    readMin: 6,
  },
  {
    id: "st-5",
    channel: "culture",
    time: "12:50 GMT",
    region: { zh: "广播艺术", en: "Broadcast Arts" },
    title: {
      zh: "百年公共广播磁带档案馆向公众免费开放 80 万分钟修复音频",
      en: "Centenary broadcast tape archive opens 800,000 restored minutes to the public",
    },
    summary: {
      zh: "涵盖 1938 年以来交响乐首演、战后口述历史与方言田野录音，全面支持文字检索。",
      en: "Restored orchestral premieres, oral histories, and regional dialect recordings dating to 1938 are now searchable with transcripts.",
    },
    readMin: 4,
  },
  {
    id: "st-6",
    channel: "news",
    time: "12:15 GMT",
    region: { zh: "公共交通", en: "Civic Transit" },
    title: {
      zh: "区域铁路统一票务清算系统上线，跨城通勤实行封顶票价",
      en: "Unified regional rail clearing launches with daily intercity fare caps",
    },
    summary: {
      zh: "新系统打通 14 家地方运营商闸机接口，高峰期跨区换乘不再重复计费。",
      en: "Fourteen regional operators integrated fare gates so peak-hour transfers no longer trigger duplicate surcharges.",
    },
    readMin: 3,
  },
];

const MOST_WATCHED = [
  {
    rank: "01",
    zh: "两分钟看懂北海跨国电网如何平衡冬季风电峰谷",
    en: "Two-minute explainer: How the North Sea grid balances winter wind",
  },
  {
    rank: "02",
    zh: "深海潜航器传回冰架底部首批高清声呐三维影像",
    en: "First 3D sonar footage from beneath the Antarctic ice shelf",
  },
  {
    rank: "03",
    zh: "1948 年修复原声：城市交响乐团室外实况录音幕后",
    en: "Restored 1948 tape: Behind the open-air symphony broadcast",
  },
  {
    rank: "04",
    zh: "田径世锦赛 1500 米预赛最后 200 米冲刺回放",
    en: "Final 200m sprint replay from the 1500m championship heats",
  },
];

type CorridorKey = "dogger" | "nordic" | "rotterdam";

const HVDC_CORRIDORS: Record<
  CorridorKey,
  { label: { zh: string; en: string }; capacity: string; detail: { zh: string; en: string } }
> = {
  dogger: {
    label: { zh: "多格滩 ↔ 鹿特丹", en: "Dogger Bank ↔ Rotterdam" },
    capacity: "8.4 GW",
    detail: {
      zh: "英国东岸与荷兰鹿特丹双向高压直流主干，预计 2028 年全线投运。",
      en: "Bi-directional UK–Netherlands HVDC subsea trunk entering full service in 2028.",
    },
  },
  nordic: {
    label: { zh: "挪威水电 ↔ 丹麦风电", en: "Norway Hydro ↔ Denmark Wind" },
    capacity: "11.2 GW",
    detail: {
      zh: "利用北欧抽水蓄能平抑北海冬季强风发电尖峰，弃风率低于 4%。",
      en: "Balances winter offshore wind peaks against Nordic hydro reservoirs (<4% curtailment).",
    },
  },
  rotterdam: {
    label: { zh: "比荷德沿海环网", en: "Benelux–German Coastal Ring" },
    capacity: "8.8 GW",
    detail: {
      zh: "连接泽布吕赫、鹿特丹与威廉港登陆换流站，为中欧工业走廊保供。",
      en: "Links Zeebrugge, Rotterdam, and Wilhelmshaven converter stations into one reserve ring.",
    },
  },
};

const AUDIO_WAVE = [8, 15, 22, 12, 26, 17, 29, 20, 14, 24, 18, 28, 13, 21, 16, 25, 10, 19, 14, 11];

export default function GelLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeChannel, setActiveChannel] = React.useState<"all" | GelChannelId>("all");
  const [savedIds, setSavedIds] = React.useState<string[]>(["st-1"]);
  const [activeLink, setActiveLink] = React.useState<CorridorKey>("dogger");
  const [playingBrief, setPlayingBrief] = React.useState(false);

  const filtered =
    activeChannel === "all" ? STORIES : STORIES.filter((s) => s.channel === activeChannel);
  const leadStory = filtered[0] ?? STORIES[0];
  const secondaryStories = filtered.slice(1);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--gel-bg-canvas)",
        color: "var(--gel-ink)",
        fontFamily: "var(--gel-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Broadcast Global Bar */}
      <div style={{ backgroundColor: "var(--gel-bg-masthead)" }} className="px-4 py-2 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <MeridianMark inverted />
            <span
              style={{ color: "var(--gel-ink-on-masthead)" }}
              className="text-xs font-extrabold tracking-[0.04em] uppercase sm:text-sm"
            >
              {isZh ? "子午公共广播" : "Meridian Public Broadcasting"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span
              style={{ color: "var(--gel-ink-on-masthead-muted)" }}
              className="inline-flex items-center gap-1.5 font-semibold"
            >
              <Headphones size={13} />
              <span>{isZh ? "声音直播 · 频道 4" : "Sounds Live · Radio 4"}</span>
            </span>
            <span
              style={{
                color: "var(--gel-ink-on-masthead)",
                borderColor: "var(--gel-border-masthead)",
              }}
              className="border-l pl-3 font-semibold"
            >
              {isZh ? `已收藏 ${savedIds.length}` : `Saved ${savedIds.length}`}
            </span>
          </div>
        </div>
      </div>

      {/* News Crimson Service Masthead */}
      <header
        style={{ backgroundColor: "var(--gel-crimson)" }}
        className="px-4 pt-3.5 pb-0 sm:px-6"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-3 pb-3">
            <div>
              <h1
                style={{ color: "var(--gel-ink-on-crimson)" }}
                className="text-2xl font-black tracking-[-0.02em] uppercase sm:text-3xl"
              >
                {isZh ? "子午新闻 · NEWS" : "MERIDIAN NEWS"}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span
                style={{
                  backgroundColor: "var(--gel-sport)",
                  color: "var(--gel-sport-ink)",
                  borderRadius: "var(--gel-radius-xs)",
                }}
                className="px-2 py-0.5 text-[11px] font-extrabold uppercase"
              >
                {isZh ? "全球双语版" : "WORLD EDITION"}
              </span>
            </div>
          </div>

          {/* Service Channel Navigation Strip */}
          <nav
            aria-label={isZh ? "广播频道筛选" : "Broadcast sections"}
            className="flex flex-wrap items-center gap-1 border-t border-white/25 pt-1"
          >
            <button
              type="button"
              onClick={() => setActiveChannel("all")}
              style={{
                color: "var(--gel-ink-on-crimson)",
                borderBottomColor:
                  activeChannel === "all" ? "var(--gel-ink-on-crimson)" : "transparent",
              }}
              className="gel-ctrl gel-focus cursor-pointer border-b-4 px-3 py-2 text-xs font-extrabold tracking-[0.03em] uppercase"
            >
              {isZh ? "全部头版" : "Top Stories"}
            </button>
            {(Object.keys(GEL_CHANNELS) as GelChannelId[]).map((ch) => {
              const active = activeChannel === ch;
              return (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setActiveChannel(ch)}
                  style={{
                    color: "var(--gel-ink-on-crimson)",
                    borderBottomColor: active ? "var(--gel-sport)" : "transparent",
                  }}
                  className="gel-ctrl gel-focus cursor-pointer border-b-4 px-3 py-2 text-xs font-extrabold tracking-[0.03em] uppercase"
                >
                  {GEL_CHANNELS[ch].label[locale]}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Breaking News Wire Strip */}
      <div
        style={{
          backgroundColor: "var(--gel-crimson-soft)",
          borderColor: "var(--gel-crimson-border)",
        }}
        className="border-b px-4 py-2 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex min-w-0 items-center gap-2.5">
            <GelLiveBadge label={isZh ? "突发直播" : "BREAKING"} />
            <span className="truncate font-bold text-[var(--gel-ink)]">
              {isZh
                ? "北海六国海上电网联合声明发布会正在鹿特丹进行，记者连线实时滚动中"
                : "Joint North Sea offshore grid briefing underway in Rotterdam — live correspondent updates"}
            </span>
          </div>
          <span
            style={{ fontFamily: "var(--gel-font-mono)", color: "var(--gel-crimson-ink-soft)" }}
            className="gel-tabular shrink-0 font-bold"
          >
            14:32 GMT
          </span>
        </div>
      </div>

      {/* Main 12-Column Broadcast Newsfront */}
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Lead Promo Hero (8 cols) */}
          <GelCard accent={leadStory.channel} className="p-5 sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {leadStory.isLive ? (
                  <GelLiveBadge label={isZh ? "直播中" : "LIVE"} timecode={leadStory.time} />
                ) : (
                  <GelServiceTag channel={leadStory.channel} locale={locale} />
                )}
                <span className="text-xs font-bold text-[var(--gel-ink-muted)]">
                  {leadStory.region[locale]}
                </span>
              </div>
              <button
                type="button"
                onClick={() => toggleSave(leadStory.id)}
                style={{
                  color: savedIds.includes(leadStory.id)
                    ? "var(--gel-crimson-ink)"
                    : "var(--gel-ink-muted)",
                }}
                className="gel-ctrl gel-focus inline-flex cursor-pointer items-center gap-1 text-xs font-bold"
              >
                <Bookmark
                  size={14}
                  fill={savedIds.includes(leadStory.id) ? "currentColor" : "none"}
                />
                <span>
                  {savedIds.includes(leadStory.id)
                    ? isZh
                      ? "已入队列"
                      : "Saved"
                    : isZh
                      ? "稍后阅读"
                      : "Save"}
                </span>
              </button>
            </div>

            <h2
              style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
              className="gel-headline mt-3 font-bold text-[var(--gel-ink)]"
            >
              {leadStory.title[locale]}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--gel-ink-secondary)] sm:text-base">
              {leadStory.summary[locale]}
            </p>

            {/* BBC-Style North Sea HVDC Interconnect Editorial SVG Map & Telemetry Plate */}
            <figure className="mt-5 border border-[var(--gel-border)] bg-[#141414] text-[#ffffff]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#343438] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 bg-[#b80000]" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-bold tracking-[0.06em] uppercase">
                    {isZh
                      ? "北海高压直流海底电网规划图 (28.4 GW)"
                      : "NORTH SEA HVDC INTERCONNECT MAP (28.4 GW)"}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {(["dogger", "nordic", "rotterdam"] as const).map((k) => {
                    const selected = activeLink === k;
                    return (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setActiveLink(k)}
                        style={{
                          backgroundColor: selected ? "#ffd230" : "#262626",
                          color: selected ? "#141414" : "#d0d2d6",
                        }}
                        className="gel-ctrl gel-focus cursor-pointer px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase"
                      >
                        {k === "dogger" ? "8.4 GW" : k === "nordic" ? "11.2 GW" : "8.8 GW"}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="p-3 sm:p-4">
                <svg
                  viewBox="0 0 640 230"
                  role="img"
                  aria-label={
                    isZh
                      ? "北海六国高压直流海底电缆互联编辑图：连接英国、挪威、丹麦、荷兰、德国与比利时海上风电枢纽"
                      : "Editorial broadcast map of the North Sea HVDC interconnect cables linking the UK, Norway, Denmark, Netherlands, Germany, and Belgium"
                  }
                  className="h-auto w-full"
                >
                  {/* Dark Broadcast Marine Graticule */}
                  <rect width="640" height="230" fill="#181c20" />
                  <g stroke="#2a3038" strokeWidth="1">
                    <line x1="0" y1="58" x2="640" y2="58" />
                    <line x1="0" y1="115" x2="640" y2="115" />
                    <line x1="0" y1="172" x2="640" y2="172" />
                    <line x1="128" y1="0" x2="128" y2="230" />
                    <line x1="256" y1="0" x2="256" y2="230" />
                    <line x1="384" y1="0" x2="384" y2="230" />
                    <line x1="512" y1="0" x2="512" y2="230" />
                  </g>

                  {/* Simplified Cartographic Landmasses */}
                  {/* UK East Coast */}
                  <path
                    d="M0 32 L116 42 L134 86 L154 134 L142 184 L102 214 L0 214 Z"
                    fill="#26282c"
                    stroke="#484b52"
                    strokeWidth="1.2"
                  />
                  {/* Norway */}
                  <path
                    d="M322 0 L476 0 L452 46 L402 68 L348 56 L326 24 Z"
                    fill="#26282c"
                    stroke="#484b52"
                    strokeWidth="1.2"
                  />
                  {/* Denmark */}
                  <path
                    d="M446 78 L516 74 L526 122 L470 132 L448 108 Z"
                    fill="#26282c"
                    stroke="#484b52"
                    strokeWidth="1.2"
                  />
                  {/* Continental Coast: Belgium / Netherlands / Germany */}
                  <path
                    d="M270 230 L292 194 L356 172 L438 156 L516 144 L640 140 L640 230 Z"
                    fill="#26282c"
                    stroke="#484b52"
                    strokeWidth="1.2"
                  />

                  {/* Offshore Wind Cluster Zones */}
                  <circle
                    cx="242"
                    cy="112"
                    r="24"
                    fill="#4dd4d4"
                    fillOpacity="0.14"
                    stroke="#4dd4d4"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx="386"
                    cy="108"
                    r="20"
                    fill="#4dd4d4"
                    fillOpacity="0.14"
                    stroke="#4dd4d4"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />

                  {/* HVDC Subsea Interconnect Trunks */}
                  {/* Corridor 1: Dogger Bank <-> Rotterdam & UK */}
                  <path
                    d="M142 132 Q196 112 242 112 Q302 128 362 178"
                    fill="none"
                    stroke={activeLink === "dogger" ? "#ffd230" : "#757980"}
                    strokeWidth={activeLink === "dogger" ? "3.5" : "2"}
                  />
                  {/* Corridor 2: Norway Hydro <-> Denmark Wind <-> Dogger */}
                  <path
                    d="M388 52 Q390 86 386 108 Q422 104 468 98"
                    fill="none"
                    stroke={activeLink === "nordic" ? "#ffd230" : "#4dd4d4"}
                    strokeWidth={activeLink === "nordic" ? "3.5" : "2"}
                  />
                  <path
                    d="M242 112 Q314 94 386 108"
                    fill="none"
                    stroke={activeLink === "nordic" ? "#ffd230" : "#4dd4d4"}
                    strokeWidth={activeLink === "nordic" ? "3" : "1.6"}
                    strokeDasharray="5 3"
                  />
                  {/* Corridor 3: Benelux-German Coastal Ring */}
                  <path
                    d="M304 198 Q334 186 362 178 Q428 164 494 154"
                    fill="none"
                    stroke={activeLink === "rotterdam" ? "#ffd230" : "#ff7878"}
                    strokeWidth={activeLink === "rotterdam" ? "3.5" : "2"}
                  />

                  {/* Key Converter Nodes */}
                  <g fontFamily="var(--gel-font-mono)" fontWeight="700">
                    {/* UK Humber */}
                    <circle
                      cx="142"
                      cy="132"
                      r="5"
                      fill="#ffffff"
                      stroke="#141414"
                      strokeWidth="1.5"
                    />
                    <text x="26" y="136" fill="#d0d2d6" fontSize="10">
                      UK · HUMBER
                    </text>

                    {/* Dogger Bank Hub */}
                    <rect
                      x="235"
                      y="105"
                      width="14"
                      height="14"
                      fill="#4dd4d4"
                      stroke="#141414"
                      strokeWidth="1.5"
                    />
                    <text x="196" y="83" fill="#4dd4d4" fontSize="9.5">
                      DOGGER BANK
                    </text>

                    {/* Norway */}
                    <circle
                      cx="388"
                      cy="52"
                      r="5"
                      fill="#ffffff"
                      stroke="#141414"
                      strokeWidth="1.5"
                    />
                    <text x="348" y="34" fill="#d0d2d6" fontSize="10">
                      NORWAY
                    </text>

                    {/* Denmark */}
                    <circle
                      cx="468"
                      cy="98"
                      r="5"
                      fill="#ffffff"
                      stroke="#141414"
                      strokeWidth="1.5"
                    />
                    <text x="480" y="102" fill="#d0d2d6" fontSize="10">
                      DENMARK
                    </text>

                    {/* Rotterdam Summit Hub (Crimson highlight) */}
                    <rect
                      x="354"
                      y="170"
                      width="16"
                      height="16"
                      fill="#b80000"
                      stroke="#ffffff"
                      strokeWidth="1.8"
                    />
                    <text x="336" y="206" fill="#ffffff" fontSize="10.5" fontWeight="800">
                      ROTTERDAM
                    </text>

                    {/* Germany */}
                    <circle
                      cx="494"
                      cy="154"
                      r="5"
                      fill="#ffffff"
                      stroke="#141414"
                      strokeWidth="1.5"
                    />
                    <text x="506" y="168" fill="#d0d2d6" fontSize="10">
                      GERMANY
                    </text>

                    {/* Belgium */}
                    <circle
                      cx="304"
                      cy="198"
                      r="4.5"
                      fill="#ffffff"
                      stroke="#141414"
                      strokeWidth="1.5"
                    />
                    <text x="234" y="218" fill="#a8acb3" fontSize="9.5">
                      BELGIUM
                    </text>
                  </g>

                  {/* Map Legend Overlay */}
                  <g transform="translate(14, 14)" fontFamily="var(--gel-font-mono)" fontSize="9">
                    <rect
                      width="146"
                      height="40"
                      fill="#141414"
                      fillOpacity="0.88"
                      stroke="#343438"
                    />
                    <line x1="10" y1="14" x2="28" y2="14" stroke="#ffd230" strokeWidth="3" />
                    <text x="34" y="17" fill="#ffffff" fontWeight="700">
                      ACTIVE HVDC LINK
                    </text>
                    <rect x="13" y="24" width="8" height="8" fill="#b80000" />
                    <text x="34" y="31" fill="#d0d2d6">
                      SUMMIT SIGNING HUB
                    </text>
                  </g>
                </svg>

                {/* Active Link Readout Strip */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#343438] pt-2.5 text-xs">
                  <div className="min-w-0">
                    <span className="font-mono font-extrabold text-[#ffd230]">
                      {HVDC_CORRIDORS[activeLink].capacity}
                    </span>
                    <span className="mx-2 text-[#757980]">|</span>
                    <span className="font-bold text-[#ffffff]">
                      {HVDC_CORRIDORS[activeLink].label[locale]}
                    </span>
                    <span className="ml-2 text-[#d0d2d6]">
                      {HVDC_CORRIDORS[activeLink].detail[locale]}
                    </span>
                  </div>
                </div>
              </div>

              {/* Editorial Caption & Attribution */}
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#343438] bg-[#1e1e1e] px-4 py-2 text-[11px] text-[#d0d2d6]">
                <span>
                  {isZh
                    ? "图 1：北海六国高压直流互联主干及海上风电集群节点示意图"
                    : "Proposed North Sea HVDC interconnect cables and offshore wind clusters (2026–2032)."}
                </span>
                <span className="font-mono text-[10px] text-[#a8acb3]">
                  {isZh
                    ? "来源：北海电网运营商联合公报"
                    : "Source: North Sea Grid Operators Consortium"}
                </span>
              </figcaption>
            </figure>

            {/* Interactive Live Correspondent Audio Strip */}
            <div
              style={{
                backgroundColor: "var(--gel-bg-subtle)",
                borderColor: "var(--gel-border)",
              }}
              className="mt-4 flex flex-wrap items-center justify-between gap-3 border p-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <button
                  type="button"
                  onClick={() => setPlayingBrief((p) => !p)}
                  style={{
                    backgroundColor: "var(--gel-crimson)",
                    color: "var(--gel-ink-on-crimson)",
                  }}
                  className="gel-ctrl gel-focus inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center"
                  aria-label={
                    playingBrief ? "Pause correspondent briefing" : "Play correspondent briefing"
                  }
                >
                  {playingBrief ? <Pause size={15} /> : <Play size={15} />}
                </button>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.04em] text-[var(--gel-crimson-ink)] uppercase">
                    <Radio size={12} />
                    <span>
                      {playingBrief
                        ? isZh
                          ? "正在播放 · 鹿特丹现场音频快报"
                          : "PLAYING · ROTTERDAM DISPATCH"
                        : isZh
                          ? "记者现场语音连线 · 02:14"
                          : "CORRESPONDENT AUDIO · 02:14"}
                    </span>
                  </div>
                  <div className="truncate text-xs font-bold text-[var(--gel-ink)]">
                    {isZh
                      ? "林致远：为何六国选在今冬统一高压直流换流标准？"
                      : "Zhiyuan Lin: Why six ministers locked in HVDC converter standards before winter"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <svg viewBox="0 0 120 26" className="h-6 w-28 shrink-0" aria-hidden="true">
                  {AUDIO_WAVE.map((h, i) => (
                    <rect
                      key={i}
                      x={i * 6 + 1}
                      y={13 - (playingBrief ? h * 0.42 : h * 0.28)}
                      width="3.5"
                      height={playingBrief ? h * 0.84 : h * 0.56}
                      fill={playingBrief && i < 11 ? "var(--gel-crimson)" : "var(--gel-ink-muted)"}
                    />
                  ))}
                </svg>
                <span
                  style={{ color: "var(--gel-ink-muted)" }}
                  className="inline-flex items-center gap-1 font-mono text-[10px] font-bold"
                >
                  <Captions size={13} />
                  <span>CC</span>
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--gel-border)] pt-3.5 text-xs text-[var(--gel-ink-muted)]">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Clock size={13} />
                <span>
                  {isZh ? `约 ${leadStory.readMin} 分钟阅读` : `${leadStory.readMin} min read`}
                </span>
              </span>
              <GelButton variant="crimson" size="sm" onClick={() => toggleSave(leadStory.id)}>
                <span>{isZh ? "进入直播专题" : "Follow Live Coverage"}</span>
                <ArrowRight size={14} />
              </GelButton>
            </div>
          </GelCard>

          {/* Most Watched / Broadcast Rail (4 cols) */}
          <GelCard className="flex flex-col justify-between p-5 lg:col-span-4">
            <div>
              <div className="flex items-center justify-between border-b-2 border-[var(--gel-ink)] pb-2.5">
                <h2 className="inline-flex items-center gap-2 text-sm font-black tracking-[0.04em] uppercase">
                  <TrendingUp size={15} style={{ color: "var(--gel-crimson-ink)" }} />
                  <span>{isZh ? "最受关注音视频" : "Most Watched & Heard"}</span>
                </h2>
                <span
                  style={{ fontFamily: "var(--gel-font-mono)" }}
                  className="text-[11px] font-bold text-[var(--gel-ink-muted)]"
                >
                  TOP 4
                </span>
              </div>

              <ol className="divide-y divide-[var(--gel-border)]">
                {MOST_WATCHED.map((item) => (
                  <li key={item.rank} className="flex items-start gap-3 py-3">
                    <span
                      style={{
                        color: "var(--gel-crimson-ink)",
                        fontFamily: "var(--gel-font-mono)",
                      }}
                      className="gel-tabular text-lg leading-none font-extrabold"
                    >
                      {item.rank}
                    </span>
                    <div className="min-w-0">
                      <div className="text-sm leading-snug font-bold text-[var(--gel-ink)]">
                        {isZh ? item.zh : item.en}
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--gel-ink-muted)]">
                        <Play size={10} fill="currentColor" />
                        <span>{isZh ? "含双语字幕" : "CC available"}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-3 pt-4">
              <div
                style={{
                  backgroundColor: "var(--gel-bg-subtle)",
                  borderColor: "var(--gel-border)",
                }}
                className="border-l-4 border-[var(--gel-world)] p-3 text-xs"
              >
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-extrabold text-[var(--gel-world-ink)] uppercase">
                  <Volume2 size={12} />
                  <span>{isZh ? "世界广播电台 · 正在播出" : "WORLD SERVICE · ON AIR"}</span>
                </div>
                <div className="mt-1 font-bold text-[var(--gel-ink)]">
                  {isZh
                    ? "《全球经济半小时》：海上电网如何重塑欧洲电价"
                    : "Global Business: How subsea HVDC reshapes winter power pricing"}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "var(--gel-sport)",
                  color: "var(--gel-sport-ink)",
                }}
                className="flex items-center justify-between gap-2 p-3"
              >
                <div className="min-w-0">
                  <div className="text-[11px] font-black tracking-[0.06em] uppercase">
                    {isZh ? "体育今晚直播" : "SPORT TONIGHT"}
                  </div>
                  <div className="truncate text-xs font-bold">
                    {isZh ? "20:00 女子 1500 米决赛" : "20:00 Women's 1500m Final"}
                  </div>
                </div>
                <span
                  style={{ fontFamily: "var(--gel-font-mono)" }}
                  className="gel-tabular shrink-0 border border-current px-1.5 py-0.5 text-[11px] font-extrabold"
                >
                  CH 2
                </span>
              </div>
            </div>
          </GelCard>
        </div>

        {/* Multi-Column Secondary Promo Grid */}
        <section className="space-y-3">
          <div className="flex items-center justify-between border-b border-[var(--gel-border)] pb-2">
            <h2 className="text-sm font-black tracking-[0.04em] uppercase">
              {activeChannel === "all"
                ? isZh
                  ? "多频道深度报道"
                  : "Across Meridian Services"
                : isZh
                  ? `${GEL_CHANNELS[activeChannel].label.zh}频道精选`
                  : `${GEL_CHANNELS[activeChannel].label.en} Highlights`}
            </h2>
            {activeChannel !== "all" ? (
              <GelButton variant="outline" size="sm" onClick={() => setActiveChannel("all")}>
                {isZh ? "查看全部频道" : "Show all channels"}
              </GelButton>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(secondaryStories.length > 0 ? secondaryStories : [leadStory]).map((story) => {
              const saved = savedIds.includes(story.id);
              return (
                <GelCard
                  key={story.id}
                  accent={story.channel}
                  className="flex flex-col justify-between p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <GelServiceTag channel={story.channel} locale={locale} />
                      <span
                        style={{ fontFamily: "var(--gel-font-mono)" }}
                        className="gel-tabular text-[11px] text-[var(--gel-ink-muted)]"
                      >
                        {story.time}
                      </span>
                    </div>
                    <h3 className="gel-headline mt-2.5 text-lg font-bold text-[var(--gel-ink)]">
                      {story.title[locale]}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--gel-ink-secondary)]">
                      {story.summary[locale]}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--gel-border)] pt-2.5 text-xs">
                    <span className="font-semibold text-[var(--gel-ink-muted)]">
                      {story.region[locale]}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSave(story.id)}
                      style={{
                        color: saved ? "var(--gel-crimson-ink)" : "var(--gel-ink)",
                      }}
                      className="gel-ctrl gel-focus cursor-pointer font-bold underline underline-offset-2"
                    >
                      {saved ? (isZh ? "已收藏" : "Saved") : isZh ? "收藏" : "Save"}
                    </button>
                  </div>
                </GelCard>
              );
            })}
          </div>
        </section>
      </main>

      {/* Authentic BBC-Style Multi-Column Broadcast Footer */}
      <footer
        style={{
          backgroundColor: "var(--gel-bg-masthead)",
          color: "var(--gel-ink-on-masthead)",
          borderColor: "var(--gel-border-masthead)",
        }}
        className="mt-8 border-t-4 border-t-[var(--gel-crimson)]"
      >
        <div className="mx-auto max-w-6xl space-y-6 px-4 py-9 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--gel-border-masthead)] pb-5">
            <div className="flex items-center gap-3">
              <MeridianMark inverted />
              <div>
                <div className="text-sm font-black tracking-[0.04em] uppercase">
                  {isZh ? "探索子午公共广播" : "Explore Meridian Public Broadcasting"}
                </div>
                <div style={{ color: "var(--gel-ink-on-masthead-muted)" }} className="text-xs">
                  {isZh
                    ? "独立新闻 · 现场体育 · 气象播报 · 声音电台 · 全球多语种频道"
                    : "Independent journalism, live sport, weather, radio & World Service"}
                </div>
              </div>
            </div>
            <span
              style={{
                backgroundColor: "var(--gel-sport)",
                color: "var(--gel-sport-ink)",
              }}
              className="px-2.5 py-1 font-mono text-[10px] font-black uppercase"
            >
              {isZh ? "全天候双语字幕" : "24/7 CLOSED CAPTIONS"}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {[
              {
                title: { zh: "新闻 · News", en: "News" },
                bar: "var(--gel-crimson)",
                items: isZh
                  ? ["全球头条", "欧洲与北海能源", "气候与环境", "事实核查台"]
                  : ["Top Stories", "Europe & Energy", "Climate & Tech", "Verify Desk"],
              },
              {
                title: { zh: "体育 · Sport", en: "Sport" },
                bar: "var(--gel-sport)",
                items: isZh
                  ? ["田径世锦赛直播", "欧洲足球比分", "网球与赛车", "每日赛程单"]
                  : ["World Athletics", "Football Scores", "Tennis & Motorsport", "Live Fixtures"],
              },
              {
                title: { zh: "气象 · Weather", en: "Weather" },
                bar: "var(--gel-science)",
                items: isZh
                  ? ["北海海况风力", "欧洲城市预报", "极端天气预警", "海洋潮汐观测"]
                  : ["North Sea Marine", "City Forecasts", "Severe Warnings", "Coastal Tides"],
              },
              {
                title: { zh: "声音 · Sounds", en: "Sounds" },
                bar: "var(--gel-culture)",
                items: isZh
                  ? ["频道 4 新闻直播", "百年磁带档案馆", "深度播客节目", "古典音乐现场"]
                  : [
                      "Radio 4 Live",
                      "Centenary Archive",
                      "Investigative Podcasts",
                      "Live Concerts",
                    ],
              },
              {
                title: { zh: "世界 · World Service", en: "World Service" },
                bar: "var(--gel-world)",
                items: isZh
                  ? ["亚太与环太平洋", "中东与非洲连线", "全球双语新闻", "多语种无障碍指南"]
                  : [
                      "Asia-Pacific Wire",
                      "Africa & Americas",
                      "Bilingual Editions",
                      "Accessibility Help",
                    ],
              },
            ].map((col) => (
              <div key={col.title.en} className="space-y-2.5">
                <h3
                  style={{ borderLeftColor: col.bar }}
                  className="border-l-4 pl-2 text-xs font-black tracking-[0.04em] uppercase"
                >
                  {col.title[locale]}
                </h3>
                <ul
                  style={{ color: "var(--gel-ink-on-masthead-muted)" }}
                  className="space-y-1.5 text-xs font-medium"
                >
                  {col.items.map((item) => (
                    <li key={item} className="hover:text-white hover:underline">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              borderColor: "var(--gel-border-masthead)",
              color: "var(--gel-ink-on-masthead-muted)",
            }}
            className="flex flex-wrap items-center justify-between gap-3 border-t pt-5 text-[11px]"
          >
            <div className="flex flex-wrap items-center gap-4 font-semibold">
              <span>{isZh ? "使用条款" : "Terms of Use"}</span>
              <span>{isZh ? "关于子午广播" : "About Meridian"}</span>
              <span>{isZh ? "隐私与 Cookie" : "Privacy & Cookies"}</span>
              <span>{isZh ? "无障碍帮助" : "Accessibility Help"}</span>
              <span>{isZh ? "编辑独立宪章" : "Editorial Guidelines"}</span>
              <span>{isZh ? "联系新闻编辑部" : "Contact the Newsroom"}</span>
            </div>
            <div className="font-mono text-[10px]">© 2026 Meridian Public Broadcasting</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
