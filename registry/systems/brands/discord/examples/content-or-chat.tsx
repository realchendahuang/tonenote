import {
  Flame,
  Hash,
  MessageSquare,
  Mic,
  MicOff,
  Pin,
  Radio,
  Send,
  Signal,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  DiscordAvatar,
  DiscordButton,
  DiscordIcon,
  DiscordReactionChip,
  DiscordRolePill,
  DiscordSegmentedControl,
  type DiscordLocale,
  type DiscordRoleKind,
} from "../primitives";

type ForumTag = "all" | "rfc" | "audio" | "showcase";

interface ForumThread {
  id: string;
  tag: Exclude<ForumTag, "all">;
  tagLabelZh: string;
  tagLabelEn: string;
  titleZh: string;
  titleEn: string;
  author: string;
  initials: string;
  accent: string;
  role: DiscordRoleKind;
  time: string;
  summaryZh: string;
  summaryEn: string;
  votes: number;
  voted: boolean;
  replies: {
    id: string;
    author: string;
    initials: string;
    accent: string;
    role: DiscordRoleKind;
    time: string;
    textZh: string;
    textEn: string;
  }[];
}

const INITIAL_THREADS: ForumThread[] = [
  {
    id: "t1",
    tag: "rfc",
    tagLabelZh: "架构提案",
    tagLabelEn: "RFC",
    titleZh: "RFC-042：跨平台语音降噪与空间混音插件扩展接口",
    titleEn: "RFC-042: Cross-Platform Noise Suppression & Spatial Mixer Plugin API",
    author: "Yuki_Core",
    initials: "YN",
    accent: "#5865f2",
    role: "admin",
    time: "2h",
    summaryZh:
      "提议为社区机器人与桌面端音频插件提供统一的 WebAssembly DSP 挂载点，让自定义混响、降噪门限和双耳定位在 12ms 帧窗口内稳定运行。",
    summaryEn:
      "Proposal to expose a unified WebAssembly DSP hook for bots and desktop audio plugins so custom reverb, noise gates, and binaural panning stay within a 12ms frame budget.",
    votes: 42,
    voted: true,
    replies: [
      {
        id: "r1",
        author: "Aria_Mod",
        initials: "AR",
        accent: "#c2282d",
        role: "mod",
        time: "1h",
        textZh: "强烈支持！特别是多人播客舞台频道里能给每位嘉宾单独加压缩器后，听感舒服太多了。",
        textEn:
          "Huge +1! Having per-speaker dynamics compression on Stage channels makes long community podcasts dramatically easier to listen to.",
      },
      {
        id: "r2",
        author: "Kael_Synth",
        initials: "KL",
        accent: "#248046",
        role: "maintainer",
        time: "35m",
        textZh: "已把压力测试样例挂进 CI，今晚可以顺便在语音舞台里直接连麦演示。",
        textEn:
          "Wired automated audio benchmark checks into CI — let's walk through a live demo during tonight's Stage session.",
      },
    ],
  },
  {
    id: "t2",
    tag: "audio",
    tagLabelZh: "音频引擎",
    tagLabelEn: "Audio",
    titleZh: "把 WebRTC 语音频道抖动缓冲降到 22ms 的实测笔记",
    titleEn: "Field Notes: Bringing WebRTC Voice Jitter Down to 22ms",
    author: "Kael_Synth",
    initials: "KL",
    accent: "#248046",
    role: "maintainer",
    time: "5h",
    summaryZh: "分享我们在 120 人同时连麦压测下的 Opus 码率自适应策略与智能降噪门限设置。",
    summaryEn:
      "Sharing adaptive Opus bitrate profiles and noise-gate thresholds from our 120-speaker concurrent voice load test.",
    votes: 29,
    voted: false,
    replies: [
      {
        id: "r3",
        author: "Milo_Dev",
        initials: "MS",
        accent: "#be185d",
        role: "boost",
        time: "3h",
        textZh: "开启 48kHz 立体声后机械键盘底噪几乎完全消失，实测太稳了！",
        textEn:
          "With 48kHz suppression enabled my mechanical keyboard clicks vanished completely — rock solid!",
      },
    ],
  },
  {
    id: "t3",
    tag: "showcase",
    tagLabelZh: "作品展示",
    tagLabelEn: "Showcase",
    titleZh: "给社区机器人做的实时 PR 进度卡片与表情投票组件",
    titleEn: "Built a Live PR Progress Card & Emoji Poll Bot Widget",
    author: "Milo_Dev",
    initials: "MS",
    accent: "#be185d",
    role: "boost",
    time: "1d",
    summaryZh: "直接在 #ship-log 频道里通过点击表情完成发布投票，达到 5 票自动触发构建流水线。",
    summaryEn:
      "Vote on release candidates directly inside #ship-log via emoji reactions; reaching 5 votes triggers the deploy pipeline.",
    votes: 57,
    voted: true,
    replies: [],
  },
];

export default function DiscordForumAndThread({ locale = "zh" }: { locale?: DiscordLocale }) {
  const isZh = locale === "zh";

  const [tagFilter, setTagFilter] = React.useState<ForumTag>("all");
  const [threads, setThreads] = React.useState<ForumThread[]>(INITIAL_THREADS);
  const [activeId, setActiveId] = React.useState(INITIAL_THREADS[0].id);
  const [replyText, setReplyText] = React.useState("");
  const [handRaised, setHandRaised] = React.useState(false);

  const visibleThreads = threads.filter((th) => tagFilter === "all" || th.tag === tagFilter);
  const activeThread =
    visibleThreads.find((t) => t.id === activeId) ?? visibleThreads[0] ?? threads[0];

  const toggleVote = (id: string) => {
    setThreads((prev) =>
      prev.map((th) =>
        th.id === id
          ? { ...th, voted: !th.voted, votes: th.voted ? th.votes - 1 : th.votes + 1 }
          : th
      )
    );
  };

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = replyText.trim();
    if (!cleaned) return;
    setThreads((prev) =>
      prev.map((th) =>
        th.id === activeThread.id
          ? {
              ...th,
              replies: [
                ...th.replies,
                {
                  id: `rep-${Date.now()}`,
                  author: "Alex_Craft",
                  initials: "ME",
                  accent: "#5865f2",
                  role: "maintainer",
                  time: isZh ? "刚刚" : "Just now",
                  textZh: cleaned,
                  textEn: cleaned,
                },
              ],
            }
          : th
      )
    );
    setReplyText("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dsc-bg-chat)",
        color: "var(--dsc-ink)",
      }}
      className="dsc-root-type min-h-full overflow-x-clip p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Live Stage Voice Banner */}
        <section
          style={{
            backgroundColor: "var(--dsc-bg-sidebar)",
            borderColor: "var(--dsc-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border p-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span
              style={{
                backgroundColor: "var(--dsc-green-soft)",
                color: "var(--dsc-green-text)",
              }}
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px]"
            >
              <DiscordIcon icon={Radio} size="md" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-sm font-extrabold text-[var(--dsc-ink)] sm:text-base">
                  {isZh
                    ? "社区舞台 · v4.2 设计与语音评审直播中"
                    : "Live Stage · v4.2 Design & Voice Review"}
                </h1>
                <span
                  style={{ fontFamily: "var(--dsc-font-mono)" }}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--dsc-green-text)]"
                >
                  <DiscordIcon icon={Signal} size="xs" />
                  <span>22ms</span>
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[var(--dsc-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <DiscordAvatar
                    initials="YN"
                    accent="#5865f2"
                    speaking
                    size="sm"
                    showPresence={false}
                  />
                  <span>Yuki_Core</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <DiscordAvatar
                    initials="KL"
                    accent="#248046"
                    speaking={handRaised}
                    size="sm"
                    showPresence={false}
                  />
                  <span>Kael_Synth</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <DiscordIcon icon={Users} size="xs" />
                  <span>{isZh ? "86 人收听中" : "86 listening"}</span>
                </span>
              </div>
            </div>
          </div>

          <DiscordButton
            variant={handRaised ? "positive" : "blurple"}
            size="sm"
            onClick={() => setHandRaised((h) => !h)}
          >
            <DiscordIcon icon={handRaised ? Mic : MicOff} size="xs" />
            <span>
              {handRaised
                ? isZh
                  ? "已举手申请上麦"
                  : "Request Sent"
                : isZh
                  ? "举手申请发言"
                  : "Request to Speak"}
            </span>
          </DiscordButton>
        </section>

        {/* Forum Tag Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--dsc-ink)]">
            <DiscordIcon icon={Hash} size="sm" className="text-[var(--dsc-ink-muted)]" />
            <span>
              {isZh ? "社区论坛 · forum-discussions" : "Community Forum · forum-discussions"}
            </span>
          </div>

          <DiscordSegmentedControl
            value={tagFilter}
            onChange={setTagFilter}
            options={[
              { value: "all", label: isZh ? "全部帖子" : "All Posts" },
              { value: "rfc", label: isZh ? "设计提案" : "RFC" },
              { value: "audio", label: isZh ? "音频引擎" : "Audio" },
              { value: "showcase", label: isZh ? "作品展示" : "Showcase" },
            ]}
          />
        </div>

        {/* Split Forum List + Active Thread */}
        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left: Forum Thread Cards */}
          <div className="min-w-0 space-y-2.5">
            {visibleThreads.map((th) => {
              const selected = th.id === activeThread.id;
              return (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => setActiveId(th.id)}
                  style={{
                    backgroundColor: selected ? "var(--dsc-bg-composer)" : "var(--dsc-bg-sidebar)",
                    borderColor: selected ? "var(--dsc-blurple-border)" : "var(--dsc-border)",
                  }}
                  className="dsc-micro flex w-full min-w-0 flex-col gap-2.5 rounded-[12px] border p-4 text-left"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--dsc-blurple-soft)",
                        color: "var(--dsc-blurple-text)",
                      }}
                      className="inline-flex items-center gap-1 rounded-[5px] px-2 py-0.5 text-[11px] font-bold"
                    >
                      <DiscordIcon icon={Flame} size="xs" />
                      <span>{isZh ? th.tagLabelZh : th.tagLabelEn}</span>
                    </span>
                    <span
                      style={{ fontFamily: "var(--dsc-font-mono)" }}
                      className="text-[11px] text-[var(--dsc-ink-muted)]"
                    >
                      {th.time}
                    </span>
                  </div>

                  <h2 className="text-sm font-bold leading-snug text-[var(--dsc-ink)]">
                    {isZh ? th.titleZh : th.titleEn}
                  </h2>

                  <p className="line-clamp-2 text-xs leading-relaxed text-[var(--dsc-ink-secondary)]">
                    {isZh ? th.summaryZh : th.summaryEn}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-[var(--dsc-ink-muted)]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--dsc-ink)]">
                      <span>{th.author}</span>
                      <DiscordRolePill role={th.role} locale={locale} />
                    </span>
                    <span className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <DiscordIcon icon={MessageSquare} size="xs" />
                        <span>{th.replies.length}</span>
                      </span>
                      <span
                        style={{ fontFamily: "var(--dsc-font-mono)" }}
                        className="font-semibold text-[var(--dsc-blurple-text)]"
                      >
                        ▲ {th.votes}
                      </span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Active Thread Reader + Live Reply Composer */}
          <section
            style={{
              backgroundColor: "var(--dsc-bg-sidebar)",
              borderColor: "var(--dsc-border)",
            }}
            className="flex min-w-0 flex-col justify-between gap-4 rounded-[12px] border p-4 sm:p-5"
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--dsc-amber)]">
                    <DiscordIcon icon={Pin} size="xs" />
                    <span>{isZh ? "当前讨论主贴" : "Active Thread"}</span>
                  </span>
                  <DiscordReactionChip
                    emoji="👍"
                    count={activeThread.votes}
                    reacted={activeThread.voted}
                    onToggle={() => toggleVote(activeThread.id)}
                  />
                </div>

                <h3 className="text-base font-extrabold text-[var(--dsc-ink)]">
                  {isZh ? activeThread.titleZh : activeThread.titleEn}
                </h3>

                <div className="flex flex-wrap items-center gap-2">
                  <DiscordAvatar
                    initials={activeThread.initials}
                    accent={activeThread.accent}
                    size="sm"
                    showPresence={false}
                  />
                  <span className="text-xs font-bold text-[var(--dsc-ink)]">
                    {activeThread.author}
                  </span>
                  <DiscordRolePill role={activeThread.role} locale={locale} />
                </div>

                <p className="text-[13px] leading-relaxed text-[var(--dsc-ink-secondary)]">
                  {isZh ? activeThread.summaryZh : activeThread.summaryEn}
                </p>
              </div>

              <div style={{ borderColor: "var(--dsc-border)" }} className="space-y-3 border-t pt-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--dsc-ink-muted)]">
                  {isZh
                    ? `楼层回复 (${activeThread.replies.length})`
                    : `Thread Replies (${activeThread.replies.length})`}
                </div>

                {activeThread.replies.length === 0 ? (
                  <p className="text-xs text-[var(--dsc-ink-muted)]">
                    {isZh
                      ? "还没有回复，抢先发表你的看法！"
                      : "No replies yet — start the conversation!"}
                  </p>
                ) : (
                  activeThread.replies.map((rep) => (
                    <div
                      key={rep.id}
                      style={{
                        backgroundColor: "var(--dsc-bg-chat)",
                        borderColor: "var(--dsc-border)",
                      }}
                      className="flex items-start gap-2.5 rounded-[10px] border p-3"
                    >
                      <DiscordAvatar
                        initials={rep.initials}
                        accent={rep.accent}
                        size="sm"
                        showPresence={false}
                      />
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-bold text-[var(--dsc-ink)]">
                            {rep.author}
                          </span>
                          <DiscordRolePill role={rep.role} locale={locale} />
                          <span
                            style={{ fontFamily: "var(--dsc-font-mono)" }}
                            className="text-[10.5px] text-[var(--dsc-ink-muted)]"
                          >
                            {rep.time}
                          </span>
                        </div>
                        <p className="break-words text-xs leading-relaxed text-[var(--dsc-ink-secondary)]">
                          {isZh ? rep.textZh : rep.textEn}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <form
              onSubmit={handleReply}
              style={{
                backgroundColor: "var(--dsc-bg-composer)",
                borderColor: "var(--dsc-border)",
              }}
              className="flex items-center gap-2 rounded-[10px] border px-3 py-2"
            >
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={isZh ? "参与此主题讨论…" : "Reply to this thread..."}
                aria-label={isZh ? "回复论坛帖子" : "Reply to forum thread"}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--dsc-ink)] placeholder:text-[var(--dsc-ink-subtle)] focus:outline-none"
              />
              <DiscordButton type="submit" variant="blurple" size="xs">
                <DiscordIcon icon={Send} size="xs" />
                <span>{isZh ? "回复" : "Post"}</span>
              </DiscordButton>
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
