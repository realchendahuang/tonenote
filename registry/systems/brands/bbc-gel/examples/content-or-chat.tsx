import {
  BarChart3,
  Captions,
  Clock,
  Headphones,
  MessageSquare,
  Pause,
  Play,
  Radio,
  Send,
  Volume2,
  VolumeX,
} from "lucide-react";
import * as React from "react";
import {
  GelButton,
  GelCard,
  type GelChannelId,
  GelLiveBadge,
  GelServiceTag,
  MeridianMark,
} from "../primitives";

interface WireDispatch {
  id: string;
  time: string;
  author: { zh: string; en: string };
  role: { zh: string; en: string };
  channel: GelChannelId;
  tag: "breaking" | "analysis" | "wire" | "audience";
  headline: { zh: string; en: string };
  body: { zh: string; en: string };
  quote?: { zh: string; en: string };
  hasCurtailmentChart?: boolean;
}

interface AudioChapter {
  id: string;
  time: string;
  progressIdx: number;
  title: { zh: string; en: string };
  speaker: { zh: string; en: string };
  caption: { zh: string; en: string };
}

const AUDIO_CHAPTERS: AudioChapter[] = [
  {
    id: "ch-1",
    time: "00:00",
    progressIdx: 6,
    title: { zh: "鹿特丹签约现场原声", en: "Rotterdam Signing Ceremony" },
    speaker: { zh: "林致远 · 鹿特丹现场", en: "Zhiyuan Lin · Rotterdam" },
    caption: {
      zh: "[实时字幕] 六国能源部长刚刚在鹿特丹港务大厅落笔签署 2032 高压直流互联框架协议…",
      en: "[CC] Six energy ministers have just signed the 2032 North Sea HVDC interconnect framework in Rotterdam...",
    },
  },
  {
    id: "ch-2",
    time: "04:15",
    progressIdx: 16,
    title: { zh: "首批 4GW 海底主干电缆拆解", en: "4GW Subsea Cable Spec" },
    speaker: { zh: "大卫·奥卡福 · 伦敦演播室", en: "David Okafor · London Studio" },
    caption: {
      zh: "[实时字幕] 首批两条 4GW 双向直流海缆将连通多格滩风电群与荷兰海岸换流站，明春启动敷设。",
      en: "[CC] The first two 4GW bi-directional subsea cables link Dogger Bank wind clusters to Dutch converter stations next spring.",
    },
  },
  {
    id: "ch-3",
    time: "09:40",
    progressIdx: 28,
    title: { zh: "冬季弃风率压降至 4% 拆解", en: "Winter Curtailment Below 4%" },
    speaker: { zh: "克拉拉·霍尔 · 电网分析席", en: "Clara Hall · Grid Analysis" },
    caption: {
      zh: "[实时字幕] 通过与挪威水电蓄能毫秒级联动，北海风电尖峰负荷不再白白浪费在限电闸口。",
      en: "[CC] Millisecond balancing against Norwegian hydro reservoirs eliminates costly winter wind curtailment spikes.",
    },
  },
  {
    id: "ch-4",
    time: "14:20",
    progressIdx: 38,
    title: { zh: "对欧洲家庭冬季电价的影响", en: "Household Winter Tariff Impact" },
    speaker: { zh: "米娜·博格 · 经济记者", en: "Mina Berg · Economics Desk" },
    caption: {
      zh: "[实时字幕] 跨国备用电力共享生效后，沿海六国 4,200 万户家庭预计在严冬高峰时段免受电价剧烈波动。",
      en: "[CC] Reserve sharing is forecast to shield 42 million coastal households from severe winter wholesale price spikes.",
    },
  },
];

const WAVEFORM_BARS = [
  10, 18, 26, 15, 32, 24, 38, 22, 14, 29, 36, 20, 12, 28, 34, 42, 25, 19, 31, 39, 27, 16, 33, 21,
  37, 29, 14, 26, 40, 31, 18, 24, 35, 28, 17, 30, 38, 22, 15, 27, 33, 19, 13, 22, 16, 11,
];

const INITIAL_DISPATCHES: WireDispatch[] = [
  {
    id: "w-4",
    time: "14:32 GMT",
    author: { zh: "林致远 · 鹿特丹现场", en: "Zhiyuan Lin · Rotterdam" },
    role: { zh: "欧洲能源首席记者", en: "Chief Energy Correspondent" },
    channel: "news",
    tag: "breaking",
    headline: {
      zh: "六国能源部长正式签署高压直流互联框架文本",
      en: "Six energy ministers sign HVDC offshore grid framework text",
    },
    body: {
      zh: "协议明确了跨国换流站统一保护标准与冬季备用电力共享机制，首批两条 4GW 海底主干电缆将于明年春动工，整体并网规模将达到 28.4 GW。",
      en: "The text standardizes cross-border converter stations and winter reserve sharing; the first two 4GW subsea trunks break ground next spring toward 28.4 GW total capacity.",
    },
    quote: {
      zh: "“当北海西侧狂风大作而东岸风平浪静时，电力不应被切掉，而应在数毫秒内跨海送达最需要的城市。”",
      en: "“When gales sweep the western North Sea while eastern coasts sit calm, clean power must cross borders in milliseconds rather than being curtailed.”",
    },
  },
  {
    id: "w-3",
    time: "14:19 GMT",
    author: { zh: "克拉拉·霍尔 · 演播室连线", en: "Clara Hall · Studio Desk" },
    role: { zh: "气候与电网分析师", en: "Climate & Grid Analyst" },
    channel: "science",
    tag: "analysis",
    headline: {
      zh: "数据图解：为何高压直流联网能将弃风率压降至 4% 以下？",
      en: "Data briefing: Why HVDC links cut winter wind curtailment below 4%",
    },
    body: {
      zh: "过去三年北海近海风电装机激增，但各国交流电网各自为政导致冬季高风速时段平均弃风率高达 11.8%。新建直流互联走廊将直接打通挪威水电蓄能库与中欧工业负荷中心。",
      en: "Offshore wind growth outpaced national AC grids over the past three winters, pushing peak curtailment to 11.8%. Direct HVDC corridors unlock Nordic hydro storage for continental load centers.",
    },
    hasCurtailmentChart: true,
  },
  {
    id: "w-2",
    time: "14:04 GMT",
    author: { zh: "米娜·博格 · 布鲁塞尔记者站", en: "Mina Berg · Brussels Bureau" },
    role: { zh: "能源经济记者", en: "Economics Correspondent" },
    channel: "news",
    tag: "wire",
    headline: {
      zh: "电网运营商承诺公开跨国电价结算透明度报告",
      en: "Grid operators commit to open cross-border tariff settlement reports",
    },
    body: {
      zh: "消费者协会关注的跨国过网费分摊规则已写入附件三，六国监管机构将每季度发布统一格式的批发电价与储能调峰审计简报。",
      en: "Annex III sets out cross-border wheeling fee allocation; regulators across all six nations will publish quarterly wholesale and storage balancing audits.",
    },
  },
  {
    id: "w-1",
    time: "13:58 GMT",
    author: { zh: "大卫·奥卡福 · 伦敦演播室", en: "David Okafor · London Studio" },
    role: { zh: "值班主播", en: "Broadcast Presenter" },
    channel: "world",
    tag: "wire",
    headline: {
      zh: "多地公共电网运营商同步公开 2030 节点地图",
      en: "Grid operators publish joint 2030 offshore node map",
    },
    body: {
      zh: "公开数据涵盖 18 座近海风电集群与沿海登陆变电站容量，面向研究机构与公众提供开放遥测接口。",
      en: "Open datasets detail 18 offshore wind clusters and coastal substations via public telemetry endpoints.",
    },
  },
];

export default function GelContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [dispatches, setDispatches] = React.useState<WireDispatch[]>(INITIAL_DISPATCHES);
  const [wireFilter, setWireFilter] = React.useState<"all" | WireDispatch["tag"]>("all");
  const [audioPlaying, setAudioPlaying] = React.useState(true);
  const [muted, setMuted] = React.useState(false);
  const [playbackSpeed, setPlaybackSpeed] = React.useState<"1.0x" | "1.25x" | "1.5x">("1.0x");
  const [captionsOn, setCaptionsOn] = React.useState(true);
  const [activeChapterId, setActiveChapterId] = React.useState<string>(AUDIO_CHAPTERS[0].id);
  const [playheadIdx, setPlayheadIdx] = React.useState<number>(AUDIO_CHAPTERS[0].progressIdx);
  const [question, setQuestion] = React.useState("");
  const [submittedNotice, setSubmittedNotice] = React.useState(false);

  const activeChapter = AUDIO_CHAPTERS.find((c) => c.id === activeChapterId) ?? AUDIO_CHAPTERS[0];

  const selectChapter = (ch: AudioChapter) => {
    setActiveChapterId(ch.id);
    setPlayheadIdx(ch.progressIdx);
    setAudioPlaying(true);
  };

  const handleSeekBar = (idx: number) => {
    setPlayheadIdx(idx);
    const matched = AUDIO_CHAPTERS.reduce<AudioChapter | undefined>(
      (found, ch) => (idx >= ch.progressIdx ? ch : found),
      undefined
    );
    if (matched) setActiveChapterId(matched.id);
  };

  const visibleDispatches =
    wireFilter === "all" ? dispatches : dispatches.filter((d) => d.tag === wireFilter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) return;
    const newEntry: WireDispatch = {
      id: `w-user-${Date.now()}`,
      time: "14:35 GMT",
      author: { zh: "听众来信 · 已核验", en: "Audience Question · Verified" },
      role: { zh: "子午直播互动台", en: "Meridian Live Desk" },
      channel: "news",
      tag: "audience",
      headline: { zh: "听众实时提问已送达演播室", en: "Live Audience Question Received" },
      body: { zh: trimmed, en: trimmed },
    };
    setDispatches((prev) => [newEntry, ...prev]);
    setQuestion("");
    setSubmittedNotice(true);
    setWireFilter("all");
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
      {/* Top Broadcast Masthead with Nav Links */}
      <header style={{ backgroundColor: "var(--gel-bg-masthead)" }} className="px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3">
              <MeridianMark inverted />
              <span
                style={{ color: "var(--gel-ink-on-masthead)" }}
                className="text-sm font-extrabold tracking-[0.02em]"
              >
                {isZh ? "子午新闻 · 突发直播电传" : "Meridian News · Live Wire"}
              </span>
            </div>
            <nav
              aria-label={isZh ? "直播间频道" : "Broadcast desk sections"}
              className="hidden items-center gap-4 border-l border-[#343438] pl-4 text-xs font-bold text-[#d0d2d6] md:flex"
            >
              <span className="text-white underline decoration-[#b80000] decoration-2 underline-offset-4">
                {isZh ? "现场直播" : "Live"}
              </span>
              <span>{isZh ? "欧洲能源" : "Europe"}</span>
              <span>{isZh ? "声音频道 4" : "Radio 4"}</span>
              <span>{isZh ? "事实核查" : "Verify"}</span>
            </nav>
          </div>
          <GelLiveBadge label={isZh ? "现场直播" : "LIVE COVERAGE"} timecode="14:35 GMT" />
        </div>
      </header>

      {/* Interactive Broadcast Audio Waveform Studio Deck + Chapter Timestamps */}
      <section
        style={{ backgroundColor: "#141414", color: "#ffffff" }}
        className="border-t-4 border-[#b80000] px-4 py-4 sm:px-6"
      >
        <div className="mx-auto max-w-6xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => setAudioPlaying((p) => !p)}
                style={{
                  backgroundColor: "#b80000",
                  color: "#ffffff",
                  borderRadius: "var(--gel-radius-xs)",
                }}
                className="gel-ctrl gel-focus inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center"
                aria-label={audioPlaying ? "Pause live radio" : "Play live radio"}
              >
                {audioPlaying ? <Pause size={17} /> : <Play size={17} />}
              </button>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-extrabold tracking-[0.04em] uppercase">
                  <span className="inline-flex items-center gap-1 text-[#ffd230]">
                    <Radio size={12} />
                    <span>
                      {audioPlaying ? (isZh ? "正在播送" : "ON AIR") : isZh ? "已暂停" : "PAUSED"}
                    </span>
                  </span>
                  <span className="text-[#a8acb3]">·</span>
                  <span>{activeChapter.speaker[locale]}</span>
                </div>
                <div className="mt-0.5 truncate text-sm font-bold text-white">
                  {activeChapter.title[locale]}
                </div>
              </div>
            </div>

            {/* Playback Speed, Mute & Captions Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPlaybackSpeed((s) =>
                    s === "1.0x" ? "1.25x" : s === "1.25x" ? "1.5x" : "1.0x"
                  )
                }
                className="gel-ctrl gel-focus cursor-pointer border border-[#48484e] bg-[#1e1e1e] px-2 py-1 font-mono text-[11px] font-bold text-[#f4f5f6]"
              >
                {playbackSpeed}
              </button>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute broadcast" : "Mute broadcast"}
                className="gel-ctrl gel-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center border border-[#48484e] bg-[#1e1e1e] text-[#f4f5f6]"
              >
                {muted ? <VolumeX size={13} /> : <Volume2 size={13} />}
              </button>
              <button
                type="button"
                onClick={() => setCaptionsOn((c) => !c)}
                style={{
                  backgroundColor: captionsOn ? "#ffd230" : "transparent",
                  color: captionsOn ? "#141414" : "#ffffff",
                  borderColor: captionsOn ? "#ffd230" : "#686870",
                }}
                className="gel-ctrl gel-focus inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-extrabold uppercase"
              >
                <Captions size={14} />
                <span>
                  {captionsOn ? (isZh ? "字幕已开" : "CC ON") : isZh ? "字幕已关" : "CC OFF"}
                </span>
              </button>
            </div>
          </div>

          {/* Interactive SVG Broadcast Audio Waveform (Click any bar to scrub) */}
          <div className="border border-[#343438] bg-[#1c1c1e] px-3 py-2.5">
            <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] font-bold text-[#a8acb3]">
              <span className="inline-flex items-center gap-1.5">
                <Headphones size={11} className="text-[#ffd230]" />
                <span>
                  {isZh
                    ? "点击声波任意位置跳转直播回听节点"
                    : "CLICK WAVEFORM TO SCRUB CORRESPONDENT AUDIO"}
                </span>
              </span>
              <span className="gel-tabular text-[#ffffff]">{activeChapter.time} / 18:45</span>
            </div>

            <svg
              viewBox="0 0 690 54"
              role="img"
              aria-label={
                isZh
                  ? "交互式新闻直播音频波形播放器"
                  : "Interactive broadcast audio waveform player"
              }
              className="h-12 w-full"
            >
              <line x1="0" y1="27" x2="690" y2="27" stroke="#343438" strokeWidth="1" />
              {WAVEFORM_BARS.map((height, idx) => {
                const x = idx * 15 + 2;
                const played = idx <= playheadIdx;
                const isPlayhead = idx === playheadIdx;
                return (
                  <g key={x} onClick={() => handleSeekBar(idx)} className="cursor-pointer">
                    <rect x={x - 2} y="0" width="14" height="54" fill="transparent" />
                    <rect
                      x={x}
                      y={27 - height / 2}
                      width="9"
                      height={height}
                      fill={isPlayhead ? "#b80000" : played ? "#ffd230" : "#4d4d54"}
                    />
                  </g>
                );
              })}
              {/* Chapter Tick Markers */}
              {AUDIO_CHAPTERS.map((ch) => {
                const cx = ch.progressIdx * 15 + 6.5;
                return (
                  <polygon
                    key={ch.id}
                    points={`${cx - 3.5},2 ${cx + 3.5},2 ${cx},7`}
                    fill={ch.id === activeChapter.id ? "#ffd230" : "#a8acb3"}
                  />
                );
              })}
            </svg>

            {/* Chapter Timestamp Buttons */}
            <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {AUDIO_CHAPTERS.map((ch) => {
                const active = ch.id === activeChapter.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => selectChapter(ch)}
                    style={{
                      backgroundColor: active ? "#2a2a2e" : "#141414",
                      borderColor: active ? "#ffd230" : "#343438",
                    }}
                    className="gel-ctrl gel-focus cursor-pointer border border-l-2 p-2 text-left"
                  >
                    <div className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold text-[#ffd230]">
                      <Clock size={10} />
                      <span>{ch.time}</span>
                    </div>
                    <div className="mt-0.5 truncate text-[11px] font-bold text-[#f4f5f6]">
                      {ch.title[locale]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Synchronized Live Closed Captions Bar */}
          {captionsOn ? (
            <div
              role="status"
              className="border-l-4 border-[#ffd230] bg-[#0c0c0d] px-3.5 py-2 text-xs leading-relaxed font-semibold text-[#f4f5f6]"
            >
              {activeChapter.caption[locale]}
            </div>
          ) : null}
        </div>
      </section>

      {/* Main Content: Key Points Rail + Filterable Correspondent Wire Stream */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Key Points & Audience Q&A Rail */}
          <aside className="space-y-4 lg:col-span-4">
            <GelCard accent="news" className="p-4">
              <h2 className="border-b border-[var(--gel-border)] pb-2 text-sm font-black uppercase">
                {isZh ? "核心要闻速览" : "Key Points"}
              </h2>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[var(--gel-ink-secondary)]">
                <li className="border-l-2 border-[var(--gel-crimson)] pl-2.5">
                  <strong className="text-[var(--gel-ink)]">14:32 GMT — </strong>
                  {isZh
                    ? "六国签署北海高压直流海上电网互联协议，覆盖 4,200 万户。"
                    : "Six nations sign the 28.4 GW North Sea HVDC interconnect pact."}
                </li>
                <li className="border-l-2 border-[var(--gel-science)] pl-2.5">
                  <strong className="text-[var(--gel-ink)]">14:19 GMT — </strong>
                  {isZh
                    ? "冬季弃风率目标从 11.8% 压降至 3.8%，减少燃气调峰依赖。"
                    : "Winter wind curtailment forecast drops from 11.8% to 3.8%."}
                </li>
                <li className="border-l-2 border-[var(--gel-world)] pl-2.5">
                  <strong className="text-[var(--gel-ink)]">14:04 GMT — </strong>
                  {isZh
                    ? "跨国过网费与储能调度审计将按季度向公众公开。"
                    : "Cross-border wheeling fees and storage audits to publish quarterly."}
                </li>
                <li className="border-l-2 border-[var(--gel-sport)] pl-2.5">
                  <strong className="text-[var(--gel-ink)]">13:58 GMT — </strong>
                  {isZh
                    ? "18 座近海风电集群节点地图首次面向公众开放。"
                    : "18 offshore wind cluster telemetry nodes published openly."}
                </li>
              </ul>
            </GelCard>

            {/* Audience Q&A Submission Box */}
            <GelCard className="p-4">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-black uppercase">
                <MessageSquare size={15} style={{ color: "var(--gel-crimson-ink)" }} />
                <span>{isZh ? "向直播记者提问" : "Ask Our Correspondents"}</span>
              </h2>
              <p className="mt-1.5 text-xs text-[var(--gel-ink-muted)]">
                {isZh
                  ? "驻鹿特丹能源记者与伦敦演播室正在持续回答听众关于电价与并网进度的提问。"
                  : "Our Rotterdam and London desks are answering listener questions on winter tariffs and subsea grid buildout."}
              </p>
              <form onSubmit={handleSubmit} className="mt-3 space-y-2.5">
                <textarea
                  rows={3}
                  value={question}
                  onChange={(e) => {
                    setQuestion(e.target.value);
                    setSubmittedNotice(false);
                  }}
                  placeholder={
                    isZh
                      ? "输入您关心的问题，导播审核后将在直播流置顶回应…"
                      : "Send a question for our Rotterdam and London correspondents..."
                  }
                  style={{
                    backgroundColor: "var(--gel-bg-surface)",
                    color: "var(--gel-ink)",
                    borderColor: "var(--gel-border-strong)",
                    borderRadius: "var(--gel-radius-xs)",
                  }}
                  className="gel-ctrl gel-focus w-full border p-2.5 text-xs placeholder:text-[var(--gel-ink-muted)]"
                />
                <GelButton variant="crimson" size="sm" type="submit" className="w-full">
                  <Send size={13} />
                  <span>{isZh ? "发送至直播间" : "Submit to Live Desk"}</span>
                </GelButton>
                {submittedNotice ? (
                  <p
                    role="status"
                    style={{ color: "var(--gel-success-ink)" }}
                    className="text-xs font-bold"
                  >
                    {isZh
                      ? "已收到您的提问并置顶至电传流。"
                      : "Question received and posted to the live wire."}
                  </p>
                ) : null}
              </form>
            </GelCard>
          </aside>

          {/* Timestamped Correspondent Wire Feed */}
          <section className="space-y-4 lg:col-span-8">
            {/* Wire Filter Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--gel-ink)] pb-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", zh: "全部电传", en: "All Updates" },
                    { id: "breaking", zh: "突发要闻", en: "Breaking" },
                    { id: "analysis", zh: "数据拆解", en: "Analysis" },
                    { id: "wire", zh: "记者站快讯", en: "Bureaus" },
                    { id: "audience", zh: "听众互动", en: "Q&A" },
                  ] as const
                ).map((f) => {
                  const active = wireFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setWireFilter(f.id)}
                      style={{
                        backgroundColor: active ? "var(--gel-crimson)" : "var(--gel-bg-subtle)",
                        color: active ? "var(--gel-ink-on-crimson)" : "var(--gel-ink)",
                      }}
                      className="gel-ctrl gel-focus cursor-pointer px-2.5 py-1 text-xs font-extrabold uppercase"
                    >
                      {isZh ? f.zh : f.en}
                    </button>
                  );
                })}
              </div>
              <span
                style={{ fontFamily: "var(--gel-font-mono)" }}
                className="gel-tabular text-xs font-bold text-[var(--gel-ink-muted)]"
              >
                {visibleDispatches.length} {isZh ? "条更新" : "POSTS"}
              </span>
            </div>

            {visibleDispatches.map((entry) => (
              <GelCard key={entry.id} accent={entry.channel} className="gel-dispatch-in p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gel-border)] pb-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      style={{
                        color: "var(--gel-crimson-ink)",
                        fontFamily: "var(--gel-font-mono)",
                      }}
                      className="gel-tabular text-xs font-extrabold"
                    >
                      {entry.time}
                    </span>
                    <GelServiceTag channel={entry.channel} locale={locale} />
                  </div>
                  <span className="text-xs font-semibold text-[var(--gel-ink-muted)]">
                    {entry.author[locale]} · {entry.role[locale]}
                  </span>
                </div>
                <h3 className="gel-headline mt-3 text-xl font-bold text-[var(--gel-ink)]">
                  {entry.headline[locale]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--gel-ink-secondary)]">
                  {entry.body[locale]}
                </p>

                {entry.quote ? (
                  <blockquote
                    style={{
                      backgroundColor: "var(--gel-bg-subtle)",
                      borderLeftColor: "var(--gel-crimson)",
                    }}
                    className="mt-3 border-l-4 px-3.5 py-2.5 text-xs leading-relaxed font-semibold text-[var(--gel-ink)] italic"
                  >
                    {entry.quote[locale]}
                  </blockquote>
                ) : null}

                {/* Inline BBC-Style Editorial SVG Data Chart inside Science Dispatch */}
                {entry.hasCurtailmentChart ? (
                  <div
                    style={{
                      backgroundColor: "var(--gel-bg-subtle)",
                      borderColor: "var(--gel-border)",
                    }}
                    className="mt-4 border p-4"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 text-xs font-extrabold uppercase">
                      <span className="inline-flex items-center gap-1.5 text-[var(--gel-ink)]">
                        <BarChart3 size={14} style={{ color: "var(--gel-science-ink)" }} />
                        <span>
                          {isZh
                            ? "北海冬季风电弃风率走势对比 (%)"
                            : "NORTH SEA WINTER WIND CURTAILMENT (%)"}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-[var(--gel-ink-muted)]">
                        2024 – 2030
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 520 112"
                      role="img"
                      aria-label={
                        isZh
                          ? "北海冬季风电弃风率由 2024 年 11.8% 下降至 2030 目标 3.8%"
                          : "Bar chart showing winter wind curtailment dropping from 11.8% in 2024 to 3.8% target by 2030"
                      }
                      className="h-auto w-full"
                    >
                      {[
                        {
                          year: "2024",
                          pct: 11.8,
                          width: 354,
                          fill: "var(--gel-crimson)",
                          note: "Baseline",
                        },
                        {
                          year: "2026",
                          pct: 7.4,
                          width: 222,
                          fill: "var(--gel-science)",
                          note: "Phase 1",
                        },
                        {
                          year: "2030",
                          pct: 3.8,
                          width: 114,
                          fill: "var(--gel-world)",
                          note: "HVDC Pact",
                        },
                      ].map((row, idx) => {
                        const y = idx * 34 + 10;
                        return (
                          <g key={row.year}>
                            <text
                              x="0"
                              y={y + 16}
                              fill="var(--gel-ink)"
                              fontSize="11"
                              fontFamily="var(--gel-font-mono)"
                              fontWeight="700"
                            >
                              {row.year}
                            </text>
                            <rect
                              x="46"
                              y={y + 3}
                              width="380"
                              height="18"
                              fill="var(--gel-bg-surface)"
                            />
                            <rect x="46" y={y + 3} width={row.width} height="18" fill={row.fill} />
                            <text
                              x={54 + row.width}
                              y={y + 16}
                              fill="var(--gel-ink)"
                              fontSize="11"
                              fontFamily="var(--gel-font-mono)"
                              fontWeight="800"
                            >
                              {row.pct.toFixed(1)}% · {row.note}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                ) : null}
              </GelCard>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
