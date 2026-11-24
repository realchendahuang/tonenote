import { Bookmark, Clock, Headphones, Mic, Radio, Send } from "lucide-react";
import * as React from "react";
import {
  MERIDIAN_RADIO_SHOWS,
  MeridianMasthead,
  MncAlert,
  MncBadge,
  MncBureauStamp,
  MncButton,
  MncFolioRule,
  MncIcon,
  MncInput,
  MncRadioPlayer,
  MncSectionHeader,
  type MncRadioShow,
} from "../primitives";

interface StudioTranscriptBrief {
  quote: { zh: string; en: string };
  speaker: { zh: string; en: string };
  companionTitle: { zh: string; en: string };
  paragraphs: Array<{ zh: string; en: string }>;
  guests: Array<{
    city: string;
    name: { zh: string; en: string };
    role: { zh: string; en: string };
  }>;
}

const SHOW_TRANSCRIPTS: Record<string, StudioTranscriptBrief> = {
  "global-brief": {
    quote: {
      zh: "“当跨境夜间列车准点率重回 96% 以上，苏黎世与米兰之间的外交与商务往来便不再依赖短途航班。”",
      en: "“Once cross-border sleeper reliability crosses 96 percent, regional diplomacy and commerce between Zurich and Milan stop defaulting to short-haul jets.”",
    },
    speaker: { zh: "卢卡斯·迈尔 · 苏黎世首席记者", en: "Lukas Meier · Zurich Bureau Chief" },
    companionTitle: {
      zh: "演播室伴读：《子午线画报》第 188 期夜间轨交实录",
      en: "Studio Companion Essay: Night-Rail Revival in Issue 188",
    },
    paragraphs: [
      {
        zh: "在清晨七点的苏黎世中央车站 14 号站台，从米兰与维也纳驶来的卧铺列车正与本地有轨电车无缝衔接。过去五年间，中欧四国铁路联合调度室统一了供电制式与夜间货运窗口，让高价值精密组件与商务旅客共享同一条低碳动脉。",
        en: "At 07:00 on Platform 14 of Zurich HB, sleeper consists arriving from Milan and Vienna meet municipal trams on the minute. Over five years, four-country rail dispatchers unified traction protocols and freight windows so precision manufacturing and diplomatic travelers share one low-carbon artery.",
      },
      {
        zh: "与此同时，东京与新加坡分社在今日节目下半段回报了太平洋港务低碳冷链的最新进展：自动化岸电改造正在将靠泊排放压低近一半。",
        en: "Later in the broadcast, our Tokyo and Singapore correspondents report on Pacific cold-chain modernization, where automated shore-power hookups have nearly halved berthing emissions.",
      },
    ],
    guests: [
      {
        city: "ZURICH",
        name: { zh: "卢卡斯·迈尔", en: "Lukas Meier" },
        role: { zh: "欧洲交通与外交线", en: "European Transit & Diplomacy" },
      },
      {
        city: "TOKYO",
        name: { zh: "佐藤遥", en: "Haruka Sato" },
        role: { zh: "东亚产业与港务线", en: "East Asia Trade & Ports" },
      },
      {
        city: "LISBON",
        name: { zh: "伊内斯·席尔瓦", en: "Ines Silva" },
        role: { zh: "大西洋能源与海洋经济", en: "Atlantic Energy & Maritime" },
      },
    ],
  },
  "urbanist-hour": {
    quote: {
      zh: "“衡量一座城市是否宜居，不在于摩天楼高度，而在于雨天夜晚人们能否舒适地步行穿过街区。”",
      en: "“A city’s livability is never measured by tower height, but by how comfortably residents walk home through a rainy evening.”",
    },
    speaker: { zh: "高桥健司 · 东京演播室主播", en: "Kenji Takahashi · Tokyo Studio Host" },
    companionTitle: {
      zh: "演播室伴读：百年杉木市民礼堂与慢城市尺度",
      en: "Studio Companion Essay: Century Timber Halls & Civic Scale",
    },
    paragraphs: [
      {
        zh: "金泽与松本最新落成的公共文化设施重新启用国产杉木大跨度榫卯结构，既降低全生命周期碳足迹，也让市民一踏入大堂便感受到温润的声学与触感。",
        en: "Newly completed civic centers in Kanazawa and Matsumoto return to regional cedar joinery—trimming embodied carbon while offering warm acoustics the moment residents step indoors.",
      },
      {
        zh: "节目中，苏黎世交通规划师进一步分享了低噪声有轨电车延伸线如何把老工业区转变为全龄友好步行街区。",
        en: "In the second chapter, Zurich transit planners explain how low-noise tram extensions transformed former rail yards into walkable mixed-age districts.",
      },
    ],
    guests: [
      {
        city: "TOKYO",
        name: { zh: "渡边理绘", en: "Rie Watanabe" },
        role: { zh: "木构公共建筑师", en: "Civic Timber Architect" },
      },
      {
        city: "ZURICH",
        name: { zh: "马丁·凯勒", en: "Martin Keller" },
        role: { zh: "市政轨交总规划师", en: "Municipal Tram Planner" },
      },
    ],
  },
  "design-desk": {
    quote: {
      zh: "“无涂布档案馆纸张之所以令人愿意珍藏十年，正因为油墨渗透进纤维后呈现出屏幕无法复制的沉静对比。”",
      en: "“Uncoated archival stock stays on readers’ shelves for a decade because ink settles into fiber with a quiet contrast glass screens cannot imitate.”",
    },
    speaker: { zh: "索菲亚·门德斯 · 里斯本设计主编", en: "Sofia Mendes · Lisbon Design Editor" },
    companionTitle: {
      zh: "演播室伴读：慢印刷、百叶外皮与可维修工业设计",
      en: "Studio Companion Essay: Slow Print, Louvers & Repairable Craft",
    },
    paragraphs: [
      {
        zh: "从里斯本老船坞里的活字与胶印混合工坊，到新加坡热带研究机构实测的陶土遮阳立面，本期《工业设计与印刷工艺周刊》追踪那些以二十年使用寿命为起点的器物与建筑。",
        en: "From hybrid letterpress workshops along Lisbon’s Tejo docks to terracotta shading laboratories in Singapore, this week’s bulletin spotlights objects and buildings engineered for twenty-year lifespans.",
      },
      {
        zh: "听众还可在下方演播室笔记栏直接提交下一期工业设计工坊探访建议，我们的四个驻外分社将在每周五直播答复。",
        en: "Listeners can also send workshop recommendations straight to the studio desk below for our Friday live mailbag across all four bureaus.",
      },
    ],
    guests: [
      {
        city: "LISBON",
        name: { zh: "索菲亚·门德斯", en: "Sofia Mendes" },
        role: { zh: "里斯本设计主编", en: "Lisbon Design Editor" },
      },
      {
        city: "SINGAPORE",
        name: { zh: "陈家明", en: "Jiaming Tan" },
        role: { zh: "赤道建筑研究员", en: "Equatorial Architecture Desk" },
      },
    ],
  },
};

const BROADCAST_SCHEDULE = [
  {
    utc: "07:00 UTC",
    local: "08:00 CET",
    bureau: "ZURICH",
    show: { zh: "全球子午线早报", en: "The Global Brief" },
    host: { zh: "安娜·林德奎斯特", en: "Anna Lindqvist" },
    format: { zh: "每日直播", en: "Live Daily" },
    live: true,
  },
  {
    utc: "10:00 UTC",
    local: "19:00 JST",
    bureau: "TOKYO",
    show: { zh: "城市主义与街区观察", en: "The Urbanist Hour" },
    host: { zh: "高桥健司", en: "Kenji Takahashi" },
    format: { zh: "专题连线", en: "Bureau Feature" },
    live: false,
  },
  {
    utc: "13:00 UTC",
    local: "13:00 WET",
    bureau: "LISBON",
    show: { zh: "工业设计与印刷工艺周刊", en: "Design Desk Weekly" },
    host: { zh: "索菲亚·门德斯", en: "Sofia Mendes" },
    format: { zh: "周播访谈", en: "Weekly Salon" },
    live: false,
  },
  {
    utc: "16:00 UTC",
    local: "00:00 SGT",
    bureau: "SINGAPORE",
    show: { zh: "亚太晚间外交与航运简报", en: "Pacific Night Briefing" },
    host: { zh: "陈家明", en: "Jiaming Tan" },
    format: { zh: "夜间轮播", en: "Overnight Desk" },
    live: false,
  },
];

interface ListenerNote {
  id: string;
  city: string;
  time: string;
  text: string;
}

export default function MonocleMagazineRadioStudio({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeShow, setActiveShow] = React.useState<MncRadioShow>(MERIDIAN_RADIO_SHOWS[0]);
  const [savedShowIds, setSavedShowIds] = React.useState<string[]>(["global-brief"]);
  const [noteInput, setNoteInput] = React.useState("");
  const [noteError, setNoteError] = React.useState<string | null>(null);
  const [studioNotice, setStudioNotice] = React.useState<string | null>(null);
  const [listenerNotes, setListenerNotes] = React.useState<ListenerNote[]>([
    {
      id: "ln-1",
      city: "ZURICH",
      time: "08:14",
      text: isZh
        ? "期待下周继续追踪苏黎世至米兰夜间列车的货运车厢配比数据。"
        : "Would love a follow-up next week on cargo-to-sleeper coach ratios along Zurich–Milan.",
    },
    {
      id: "ln-2",
      city: "TOKYO",
      time: "16:08",
      text: isZh
        ? "金泽杉木市民礼堂的声学采样非常清晰，能否公布纸刊第 58 页图纸索引？"
        : "The acoustic recording inside Kanazawa’s timber hall was crisp—will p.058 include drawings?",
    },
  ]);

  const transcript = SHOW_TRANSCRIPTS[activeShow.id] ?? SHOW_TRANSCRIPTS["global-brief"];
  const isSaved = savedShowIds.includes(activeShow.id);

  const toggleSaveEpisode = () => {
    setSavedShowIds((prev) =>
      prev.includes(activeShow.id)
        ? prev.filter((id) => id !== activeShow.id)
        : [...prev, activeShow.id]
    );
    setStudioNotice(
      isSaved
        ? isZh
          ? `已取消收藏节目《${activeShow.title.zh}》`
          : `Removed "${activeShow.title.en}" from saved episodes`
        : isZh
          ? `已将《${activeShow.title.zh}》加入 24/7 收听书签`
          : `Bookmarked "${activeShow.title.en}" to your 24/7 listening folio`
    );
  };

  const handleNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = noteInput.trim();
    if (cleaned.length < 4) {
      setNoteError(
        isZh
          ? "请输入至少 4 个字符的演播室听众提问或连线备注。"
          : "Enter at least 4 characters for a studio note."
      );
      return;
    }
    setNoteError(null);
    setListenerNotes((prev) => [
      {
        id: `ln-${Date.now()}`,
        city: activeShow.studioCity,
        time: "LIVE",
        text: cleaned,
      },
      ...prev,
    ]);
    setNoteInput("");
    setStudioNotice(
      isZh
        ? `听众来信已送达 ${activeShow.studioCity} 演播室导播台。`
        : `Listener note queued at the ${activeShow.studioCity} studio desk.`
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--mnc-bg)",
        color: "var(--mnc-ink)",
        fontFamily: "var(--mnc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <MeridianMasthead
          issueLabel={isZh ? "MERIDIAN RADIO 24 · 演播室直播" : "MERIDIAN RADIO 24 · LIVE STUDIO"}
          bureauSummary={
            isZh
              ? "全天候 24/7 国际广播简报 · 苏黎世 / 东京 / 里斯本 / 新加坡 轮值播音"
              : "24/7 INTERNATIONAL BRIEFINGS · ZURICH / TOKYO / LISBON / SINGAPORE"
          }
        />

        {studioNotice ? (
          <MncAlert
            tone="ochre"
            title={isZh ? "演播室导播台回执" : "Broadcast Desk Notice"}
            action={
              <MncButton variant="ghost" size="sm" onClick={() => setStudioNotice(null)}>
                {isZh ? "关闭" : "Dismiss"}
              </MncButton>
            }
          >
            {studioNotice}
          </MncAlert>
        ) : null}

        {/* Flagship Signature <MncRadioPlayer> */}
        <MncRadioPlayer
          locale={locale}
          initialShowId={activeShow.id}
          onShowChange={(nextShow) => setActiveShow(nextShow)}
        />

        {/* Bespoke Live Studio Signal Waveform & Meridian Relay SVG Plate */}
        <section
          style={{
            backgroundColor: "var(--mnc-surface-card)",
            borderColor: "var(--mnc-border)",
            borderTopColor: "var(--mnc-primary)",
          }}
          className="grid grid-cols-1 gap-4 border border-t-2 p-4 md:grid-cols-12 md:items-center"
        >
          <div className="min-w-0 space-y-1.5 md:col-span-5">
            <div className="flex items-center gap-2">
              <MncBadge tone="crimson" solid dot>
                {activeShow.studioCity}
              </MncBadge>
              <span
                style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
                className="mnc-tabular text-[11px] font-semibold"
              >
                {activeShow.streamCode} · 192 KBPS
              </span>
            </div>
            <h2 className="mnc-headline text-[18px] font-bold">
              {isZh
                ? "全球驻外演播室实时电平与中继弧线"
                : "Live Studio Waveform & Global Bureau Relay"}
            </h2>
            <p
              style={{ color: "var(--mnc-ink-secondary)" }}
              className="text-[12.5px] leading-relaxed"
            >
              {isZh
                ? "伦敦 Midori House 主控台正同步接力苏黎世、东京、香港与米兰演播室光纤链路。"
                : "Marylebone Midori House master desk syncing live fiber links across Zürich, Tokyo, Hong Kong, and Milan."}
            </p>
          </div>
          <div className="min-w-0 md:col-span-7">
            <svg
              viewBox="0 0 420 68"
              className="h-[64px] w-full"
              role="img"
              aria-label={
                isZh
                  ? "24/7 广播演播室音频波形与中继指示图"
                  : "Live Radio 24 broadcast studio waveform and relay meter"
              }
            >
              <line
                x1="0"
                y1="34"
                x2="420"
                y2="34"
                stroke="var(--mnc-border)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              {[
                8, 16, 28, 20, 34, 48, 38, 22, 44, 54, 40, 26, 50, 36, 20, 32, 46, 56, 42, 28, 38,
                52, 44, 30, 22, 36, 48, 34, 24, 18, 30, 40, 26, 16, 22, 14, 18, 12,
              ].map((h, i) => {
                const isPlayed = i < 23;
                return (
                  <rect
                    key={i}
                    x={i * 11 + 2}
                    y={34 - h / 2}
                    width="6"
                    height={h}
                    fill={isPlayed ? "var(--mnc-wave-bar)" : "var(--mnc-wave-track)"}
                  />
                );
              })}
              {/* Playhead indicator */}
              <line
                x1="255"
                y1="4"
                x2="255"
                y2="64"
                stroke="var(--mnc-crimson)"
                strokeWidth="1.6"
              />
              <circle cx="255" cy="8" r="3" fill="var(--mnc-crimson)" />
            </svg>
          </div>
        </section>

        {/* Two-Column Studio Desk: Companion Transcript Essay + Live Bureau Mailbag */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Columns: Studio Quote & Companion Print Essay */}
          <article
            style={{
              backgroundColor: "var(--mnc-surface-card)",
              borderColor: "var(--mnc-border)",
              boxShadow: "var(--mnc-shadow-plate)",
            }}
            className="min-w-0 space-y-5 border p-5 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <MncBureauStamp
                bureau={activeShow.studioCity}
                beat={isZh ? "演播室精选实录" : "STUDIO TRANSCRIPT"}
                tone="ochre"
              />
              <MncButton
                variant={isSaved ? "primary" : "default"}
                size="sm"
                leftIcon={<MncIcon icon={Bookmark} size="xs" />}
                onClick={toggleSaveEpisode}
              >
                {isSaved
                  ? isZh
                    ? "已收藏本期"
                    : "Episode Saved"
                  : isZh
                    ? "收藏本期节目"
                    : "Save Episode"}
              </MncButton>
            </div>

            <blockquote
              style={{
                backgroundColor: "var(--mnc-surface)",
                borderLeftColor: "var(--mnc-primary)",
              }}
              className="space-y-1.5 border-l-[3px] px-4 py-3"
            >
              <p className="mnc-headline text-[18px] font-semibold italic sm:text-[20px]">
                {isZh ? transcript.quote.zh : transcript.quote.en}
              </p>
              <footer
                style={{ color: "var(--mnc-ink-muted)" }}
                className="text-[12px] font-semibold"
              >
                — {isZh ? transcript.speaker.zh : transcript.speaker.en}
              </footer>
            </blockquote>

            <div className="space-y-3">
              <h2 className="mnc-headline text-[21px] font-bold">
                {isZh ? transcript.companionTitle.zh : transcript.companionTitle.en}
              </h2>
              {transcript.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  style={{ color: "var(--mnc-ink-secondary)" }}
                  className="max-w-prose text-[14.5px] leading-[1.75]"
                >
                  {isZh ? p.zh : p.en}
                </p>
              ))}
            </div>

            {/* On-Air Bureau Contributors */}
            <div
              style={{ borderTopColor: "var(--mnc-border)" }}
              className="space-y-2.5 border-t pt-4"
            >
              <div
                style={{ color: "var(--mnc-ink-muted)" }}
                className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.09em] uppercase"
              >
                <MncIcon icon={Mic} size="xs" />
                <span>{isZh ? "本期连线驻外记者" : "ON-AIR BUREAU CONTRIBUTORS"}</span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {transcript.guests.map((g) => (
                  <div
                    key={g.city + g.name.en}
                    style={{
                      backgroundColor: "var(--mnc-surface)",
                      borderColor: "var(--mnc-border)",
                    }}
                    className="border p-2.5"
                  >
                    <div
                      style={{
                        color: "var(--mnc-primary-ink)",
                        fontFamily: "var(--mnc-font-mono)",
                      }}
                      className="text-[10px] font-bold tracking-[0.09em] uppercase"
                    >
                      {g.city}
                    </div>
                    <div className="mt-0.5 text-[13px] font-bold">
                      {isZh ? g.name.zh : g.name.en}
                    </div>
                    <div style={{ color: "var(--mnc-ink-muted)" }} className="text-[11.5px]">
                      {isZh ? g.role.zh : g.role.en}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Right 5 Columns: Studio Listener Desk & Note Form */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <div
              style={{
                backgroundColor: "var(--mnc-surface-card)",
                borderColor: "var(--mnc-border)",
                borderTopColor: "var(--mnc-crimson)",
              }}
              className="space-y-4 border border-t-2 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MncIcon icon={Headphones} size="sm" />
                  <h3 className="mnc-headline text-[17px] font-bold">
                    {isZh ? "演播室听众来信台" : "Live Studio Listener Desk"}
                  </h3>
                </div>
                <MncBadge tone="crimson" dot>
                  {activeShow.studioCity}
                </MncBadge>
              </div>

              <form onSubmit={handleNoteSubmit} noValidate className="space-y-3">
                <MncInput
                  id="mnc-studio-note"
                  label={isZh ? "向当值主播提交问题或选题线索" : "Send a Question to the Live Desk"}
                  value={noteInput}
                  onChange={setNoteInput}
                  placeholder={
                    isZh
                      ? "例如：请介绍里斯本老船坞印刷厂开放时间..."
                      : "e.g. Ask Lisbon bureau about shipyard press hours..."
                  }
                  error={noteError}
                />
                <MncButton
                  type="submit"
                  variant="ink"
                  size="sm"
                  className="w-full"
                  leftIcon={<MncIcon icon={Send} size="xs" />}
                >
                  {isZh ? "发往导播台" : "Dispatch to Studio"}
                </MncButton>
              </form>

              <div style={{ borderColor: "var(--mnc-border)" }} className="divide-y border-t pt-1">
                {listenerNotes.map((note) => (
                  <div
                    key={note.id}
                    style={{ borderColor: "var(--mnc-border)" }}
                    className="space-y-1 py-2.5"
                  >
                    <div className="flex items-center justify-between text-[10.5px]">
                      <span
                        style={{ color: "var(--mnc-navy-ink)" }}
                        className="font-bold tracking-[0.09em] uppercase"
                      >
                        {note.city}
                      </span>
                      <span
                        style={{
                          color: "var(--mnc-ink-muted)",
                          fontFamily: "var(--mnc-font-mono)",
                        }}
                        className="mnc-tabular"
                      >
                        {note.time}
                      </span>
                    </div>
                    <p
                      style={{ color: "var(--mnc-ink-secondary)" }}
                      className="text-[12.5px] leading-[1.55]"
                    >
                      {note.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* 24/7 Global Broadcast Schedule Table (overflow-x-auto) */}
        <section className="space-y-3">
          <MncSectionHeader
            kicker={isZh ? "全球 24/7 广播节目单" : "24/7 BROADCAST SCHEDULE"}
            title={
              isZh ? "四大驻外演播室每日轮值时刻" : "Daily Studio Handovers Across Four Bureaus"
            }
            onAirLabel={isZh ? "全年无休" : "24/7"}
          />

          <div
            style={{
              backgroundColor: "var(--mnc-surface-card)",
              borderColor: "var(--mnc-border)",
            }}
            className="overflow-x-auto border"
          >
            <table className="w-full min-w-[620px] border-collapse text-left text-[12.5px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--mnc-surface-elevated)",
                    borderBottomColor: "var(--mnc-border)",
                    color: "var(--mnc-ink-secondary)",
                  }}
                  className="border-b text-[11px] font-bold tracking-[0.07em] uppercase"
                >
                  <th className="px-3.5 py-2.5">UTC</th>
                  <th className="px-3.5 py-2.5">{isZh ? "当地时间" : "Local Studio"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "演播分社" : "Bureau"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "节目名称" : "Program"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "当值主播" : "Host"}</th>
                  <th className="px-3.5 py-2.5 text-right">{isZh ? "形态" : "Format"}</th>
                </tr>
              </thead>
              <tbody style={{ borderColor: "var(--mnc-border)" }} className="divide-y">
                {BROADCAST_SCHEDULE.map((row) => (
                  <tr key={row.utc} style={{ borderColor: "var(--mnc-border)" }}>
                    <td
                      style={{ fontFamily: "var(--mnc-font-mono)", color: "var(--mnc-ink)" }}
                      className="mnc-tabular px-3.5 py-3 font-semibold whitespace-nowrap"
                    >
                      {row.utc}
                    </td>
                    <td
                      style={{ fontFamily: "var(--mnc-font-mono)", color: "var(--mnc-ink-muted)" }}
                      className="mnc-tabular px-3.5 py-3 whitespace-nowrap"
                    >
                      {row.local}
                    </td>
                    <td className="px-3.5 py-3 whitespace-nowrap">
                      <MncBureauStamp bureau={row.bureau} tone={row.live ? "crimson" : "navy"} />
                    </td>
                    <td className="px-3.5 py-3 font-semibold">
                      {isZh ? row.show.zh : row.show.en}
                    </td>
                    <td style={{ color: "var(--mnc-ink-secondary)" }} className="px-3.5 py-3">
                      {isZh ? row.host.zh : row.host.en}
                    </td>
                    <td className="px-3.5 py-3 text-right whitespace-nowrap">
                      <MncBadge tone={row.live ? "crimson" : "ochre"} dot={row.live}>
                        {isZh ? row.format.zh : row.format.en}
                      </MncBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <MncFolioRule label="MERIDIAN RADIO 24 · STUDIO DESK · ZURICH / TOKYO / LISBON / SINGAPORE" />

        <footer
          style={{ color: "var(--mnc-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
        >
          <div className="flex items-center gap-2">
            <MncIcon icon={Radio} size="xs" />
            <span>
              {isZh
                ? "Meridian Radio 24 · 24/7 全天候广播与纸刊同步编辑"
                : "Meridian Radio 24 · Continuous Print-Synced Broadcast"}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <MncIcon icon={Clock} size="xs" />
            <span style={{ fontFamily: "var(--mnc-font-mono)" }} className="mnc-tabular">
              SHOW: {activeShow.streamCode} · SAVED: {savedShowIds.length}
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
