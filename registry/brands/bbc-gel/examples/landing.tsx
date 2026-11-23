import { ArrowRight, Bookmark, Clock, Headphones, Play, Radio, TrendingUp } from "lucide-react";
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

export default function GelLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeChannel, setActiveChannel] = React.useState<"all" | GelChannelId>("all");
  const [savedIds, setSavedIds] = React.useState<string[]>(["st-1"]);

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

            {/* Broadcast Visual Plate (Pure CSS Telemetry Graphic) */}
            <div
              style={{
                backgroundColor: "var(--gel-bg-masthead)",
                color: "var(--gel-ink-on-masthead)",
              }}
              className="mt-5 grid grid-cols-1 gap-3 p-4 sm:grid-cols-3"
            >
              <div>
                <div
                  style={{ color: "var(--gel-ink-on-masthead-muted)" }}
                  className="text-[11px] font-bold uppercase"
                >
                  {isZh ? "互联装机容量" : "Interconnect Capacity"}
                </div>
                <div
                  style={{ fontFamily: "var(--gel-font-mono)" }}
                  className="gel-tabular mt-1 text-xl font-bold"
                >
                  28.4 GW
                </div>
              </div>
              <div className="border-t border-white/15 pt-2 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3">
                <div
                  style={{ color: "var(--gel-ink-on-masthead-muted)" }}
                  className="text-[11px] font-bold uppercase"
                >
                  {isZh ? "目标弃风率" : "Target Curtailment"}
                </div>
                <div
                  style={{ fontFamily: "var(--gel-font-mono)", color: "var(--gel-sport)" }}
                  className="gel-tabular mt-1 text-xl font-bold"
                >
                  &lt; 4.0%
                </div>
              </div>
              <div className="border-t border-white/15 pt-2 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-3">
                <div
                  style={{ color: "var(--gel-ink-on-masthead-muted)" }}
                  className="text-[11px] font-bold uppercase"
                >
                  {isZh ? "播报信号状态" : "Broadcast Feed"}
                </div>
                <div className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold">
                  <Radio size={14} style={{ color: "var(--gel-sport)" }} />
                  <span>{isZh ? "双语字幕同步" : "Bilingual CC On"}</span>
                </div>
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
                        <span>{isZh ? "含无障碍字幕" : "CC available"}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div
              style={{
                backgroundColor: "var(--gel-sport)",
                color: "var(--gel-sport-ink)",
              }}
              className="mt-4 flex items-center justify-between gap-2 p-3"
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
    </div>
  );
}
