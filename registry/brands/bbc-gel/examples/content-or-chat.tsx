import { Captions, MessageSquare, Pause, Play, Send, Volume2 } from "lucide-react";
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
  headline: { zh: string; en: string };
  body: { zh: string; en: string };
}

const INITIAL_DISPATCHES: WireDispatch[] = [
  {
    id: "w-3",
    time: "14:32 GMT",
    author: { zh: "林致远 · 鹿特丹现场", en: "Zhiyuan Lin · Rotterdam" },
    role: { zh: "欧洲能源首席记者", en: "Chief Energy Correspondent" },
    channel: "news",
    headline: {
      zh: "六国能源部长正式签署高压直流互联框架文本",
      en: "Six energy ministers sign HVDC offshore grid framework text",
    },
    body: {
      zh: "协议明确了跨国换流站统一保护标准与冬季备用电力共享机制，首批两条 4GW 海底主干电缆将于明年春动工。",
      en: "The text standardizes cross-border converter stations and winter reserve sharing; the first two 4GW subsea trunks break ground next spring.",
    },
  },
  {
    id: "w-2",
    time: "14:19 GMT",
    author: { zh: "克拉拉·霍尔 · 演播室连线", en: "Clara Hall · Studio Desk" },
    role: { zh: "气候与电网分析师", en: "Climate & Grid Analyst" },
    channel: "science",
    headline: {
      zh: "为何高压直流联网能将弃风率压降至 4% 以下？",
      en: "Why HVDC interconnection cuts wind curtailment below 4%",
    },
    body: {
      zh: "当北海西岸风力骤增时，直流链路可在毫秒级将富余电力调配至东岸储能枢纽，显著降低燃气调峰电厂启动频次。",
      en: "When North Sea gusts surge in the west, HVDC links route surplus load to eastern storage hubs in milliseconds, reducing gas peaker starts.",
    },
  },
  {
    id: "w-1",
    time: "13:58 GMT",
    author: { zh: "大卫·奥卡福 · 伦敦演播室", en: "David Okafor · London Studio" },
    role: { zh: "值班主播", en: "Broadcast Presenter" },
    channel: "world",
    headline: {
      zh: "多地公共电网运营商同步公开 2030 节点地图",
      en: "Grid operators publish joint 2030 offshore node map",
    },
    body: {
      zh: "公开数据涵盖 18 座近海风电集群与沿海登陆变电站容量，面向研究机构与公众提供开放接口。",
      en: "Open datasets detail 18 offshore wind clusters and coastal substations via public telemetry endpoints.",
    },
  },
];

export default function GelContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [dispatches, setDispatches] = React.useState<WireDispatch[]>(INITIAL_DISPATCHES);
  const [audioPlaying, setAudioPlaying] = React.useState(true);
  const [captionsOn, setCaptionsOn] = React.useState(true);
  const [question, setQuestion] = React.useState("");
  const [submittedNotice, setSubmittedNotice] = React.useState(false);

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
      headline: { zh: "听众实时提问已送达演播室", en: "Live Audience Question Received" },
      body: { zh: trimmed, en: trimmed },
    };
    setDispatches((prev) => [newEntry, ...prev]);
    setQuestion("");
    setSubmittedNotice(true);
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
      {/* Masthead & Live Event Banner */}
      <header style={{ backgroundColor: "var(--gel-bg-masthead)" }} className="px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MeridianMark inverted />
            <span
              style={{ color: "var(--gel-ink-on-masthead)" }}
              className="text-sm font-extrabold"
            >
              {isZh ? "子午新闻 · 突发直播电传" : "Meridian News · Live Broadcast Wire"}
            </span>
          </div>
          <GelLiveBadge label={isZh ? "现场直播" : "LIVE COVERAGE"} timecode="14:35 GMT" />
        </div>
      </header>

      {/* Live Audio & Closed Captions Control Strip */}
      <div
        style={{
          backgroundColor: "var(--gel-crimson)",
          color: "var(--gel-ink-on-crimson)",
        }}
        className="px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setAudioPlaying((p) => !p)}
              style={{
                backgroundColor: "var(--gel-ink-on-crimson)",
                color: "var(--gel-crimson)",
                borderRadius: "var(--gel-radius-xs)",
              }}
              className="gel-ctrl gel-focus inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center"
              aria-label={audioPlaying ? "Pause live radio" : "Play live radio"}
            >
              {audioPlaying ? <Pause size={16} /> : <Play size={16} />}
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase">
                <Volume2 size={13} />
                <span>
                  {audioPlaying
                    ? isZh
                      ? "正在收听：鹿特丹峰会双语同声传译"
                      : "Listening: Rotterdam Summit Live Audio"
                    : isZh
                      ? "直播音频已暂停"
                      : "Live Audio Paused"}
                </span>
              </div>
              {captionsOn ? (
                <p className="mt-0.5 truncate text-xs opacity-95">
                  {isZh
                    ? "[实时字幕] 部长联合记者会确认第一阶段 8GW 跨国电缆将于明年启动敷设…"
                    : "[CC] Joint ministers confirm Phase 1 8GW subsea interconnect trenching begins next year..."}
                </p>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCaptionsOn((c) => !c)}
            style={{
              backgroundColor: captionsOn ? "var(--gel-sport)" : "transparent",
              color: captionsOn ? "var(--gel-sport-ink)" : "var(--gel-ink-on-crimson)",
              borderColor: "var(--gel-ink-on-crimson)",
              borderRadius: "var(--gel-radius-xs)",
            }}
            className="gel-ctrl gel-focus inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-extrabold uppercase"
          >
            <Captions size={14} />
            <span>{captionsOn ? (isZh ? "字幕已开" : "CC ON") : isZh ? "字幕已关" : "CC OFF"}</span>
          </button>
        </div>
      </div>

      {/* Main Content: Key Points Rail + Live Dispatch Stream */}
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
                    ? "六国签署北海高压直流海上电网互联协议。"
                    : "Six nations sign the North Sea HVDC interconnect pact."}
                </li>
                <li className="border-l-2 border-[var(--gel-science)] pl-2.5">
                  <strong className="text-[var(--gel-ink)]">14:19 GMT — </strong>
                  {isZh
                    ? "冬季弃风率目标压降至 4% 以下，减少燃气调峰依赖。"
                    : "Target winter wind curtailment drops below 4% across coastal hubs."}
                </li>
                <li className="border-l-2 border-[var(--gel-world)] pl-2.5">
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
            {dispatches.map((entry) => (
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
              </GelCard>
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}
