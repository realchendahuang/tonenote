import * as React from "react";
import {
  ArrowBigUp,
  Bookmark,
  Flame,
  MessageSquare,
  Send,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  BrtButton,
  BrtCard,
  BrtIcon,
  BrtSticker,
  BrtStickerTag,
  type BrtTone,
} from "../primitives";

type ZineLocale = "zh" | "en";
type CommentTag = "idea" | "praise" | "critique";

interface CommentEntry {
  id: string;
  author: string;
  handle: string;
  avatarTone: BrtTone;
  isMaker?: boolean;
  tag: CommentTag;
  votes: number;
  voted: boolean;
  timeZh: string;
  timeEn: string;
  bodyZh: string;
  bodyEn: string;
}

const INITIAL_COMMENTS: CommentEntry[] = [
  {
    id: "c1",
    author: "Kira Chen",
    handle: "@kiraprint",
    avatarTone: "cyan",
    tag: "praise",
    votes: 42,
    voted: true,
    timeZh: "14 分钟前",
    timeEn: "14m ago",
    bodyZh:
      "把按钮按下时真正位移 (4px, 4px) 压进硬阴影的设计太爽了！以前很多仿粗野主义只画了黑框，但忘了机械手感才是灵魂。",
    bodyEn:
      "Translating buttons (4px, 4px) flush into the hard shadow on click is the secret sauce. Most imitations draw black borders and forget the mechanical snap.",
  },
  {
    id: "c2",
    author: "ZinePress Editorial",
    handle: "@zinepress",
    avatarTone: "yellow",
    isMaker: true,
    tag: "idea",
    votes: 31,
    voted: false,
    timeZh: "9 分钟前",
    timeEn: "9m ago",
    bodyZh:
      "回复 @kiraprint：非常赞同！另外我们把亮色块上的字全部强制锁定为 #111111，这样就算切换到暗色漫画炭黑主题，酸性黄和薄荷绿依然清晰锐利。",
    bodyEn:
      "Replying to @kiraprint: 100%! We also locked text on vivid fills strictly to #111111 so Acid Yellow and Mint stay razor-sharp even in Dark Comic Charcoal mode.",
  },
  {
    id: "c3",
    author: "Milo Novak",
    handle: "@milo_ships",
    avatarTone: "mint",
    tag: "critique",
    votes: 19,
    voted: false,
    timeZh: "32 分钟前",
    timeEn: "32m ago",
    bodyZh:
      "希望下期能聊聊 65% 留白纪律：怎么在暖米白纸底上克制地使用电光青和热珊瑚，避免整页变成游乐场传单。",
    bodyEn:
      "Would love next issue to break down the 65% paper rule—how to pace Electric Cyan and Hot Coral so a dashboard feels editorial instead of chaotic.",
  },
];

const REACTION_SEEDS = [
  { id: "fire", emoji: "🔥", labelZh: "够燃", labelEn: "FIRE", count: 84, tone: "coral" as BrtTone },
  { id: "ship", emoji: "⚡", labelZh: "速发", labelEn: "SHIP IT", count: 63, tone: "yellow" as BrtTone },
  { id: "bold", emoji: "💥", labelZh: "硬核", labelEn: "BOLD", count: 49, tone: "cyan" as BrtTone },
  { id: "watch", emoji: "👀", labelZh: "追更", labelEn: "WATCHING", count: 27, tone: "mint" as BrtTone },
];

export default function NeoBrutalismZineExample({
  locale = "zh",
}: {
  locale?: ZineLocale;
}) {
  const isZh = locale === "zh";

  const [articleVotes, setArticleVotes] = React.useState(248);
  const [articleVoted, setArticleVoted] = React.useState(false);
  const [bookmarked, setBookmarked] = React.useState(false);
  const [reactions, setReactions] = React.useState(
    REACTION_SEEDS.map((r) => ({ ...r, active: r.id === "ship" }))
  );

  const [sortMode, setSortMode] = React.useState<"hot" | "new" | "maker">("hot");
  const [comments, setComments] = React.useState<CommentEntry[]>(INITIAL_COMMENTS);
  const [draftText, setDraftText] = React.useState("");
  const [draftTag, setDraftTag] = React.useState<CommentTag>("idea");

  const toggleArticleVote = () => {
    setArticleVoted((v) => {
      setArticleVotes((n) => (v ? n - 1 : n + 1));
      return !v;
    });
  };

  const toggleReaction = (id: string) => {
    setReactions((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, active: !r.active, count: r.active ? r.count - 1 : r.count + 1 }
          : r
      )
    );
  };

  const toggleCommentVote = (id: string) => {
    setComments((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, voted: !c.voted, votes: c.voted ? c.votes - 1 : c.votes + 1 }
          : c
      )
    );
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draftText.trim();
    if (!text) return;
    setComments((prev) => [
      {
        id: `c-${Date.now()}`,
        author: isZh ? "你（独立读者）" : "You (Indie Reader)",
        handle: "@reader_now",
        avatarTone: "violet",
        tag: draftTag,
        votes: 1,
        voted: true,
        timeZh: "刚刚",
        timeEn: "Just now",
        bodyZh: text,
        bodyEn: text,
      },
      ...prev,
    ]);
    setDraftText("");
  };

  const visibleComments = [...comments]
    .filter((c) => (sortMode === "maker" ? Boolean(c.isMaker) : true))
    .sort((a, b) => (sortMode === "hot" ? b.votes - a.votes : 0));

  const tagToneMap: Record<CommentTag, { tone: BrtTone; zh: string; en: string }> = {
    idea: { tone: "cyan", zh: "灵感", en: "IDEA" },
    praise: { tone: "mint", zh: "力挺", en: "PRAISE" },
    critique: { tone: "coral", zh: "犀利", en: "TAKE" },
  };

  return (
    <div className="brt-canvas brt-dot-grid min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* ZINE EDITORIAL FEATURE CARD */}
        <article>
          <BrtCard tone="surface" shadow="lg" className="overflow-hidden p-0">
            {/* Issue Stamp Header Strip */}
            <div
              style={{ backgroundColor: "var(--brt-yellow)", color: "#111111" }}
              className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-[var(--brt-border-ink)] px-5 py-3.5 sm:px-7"
            >
              <div className="flex flex-wrap items-center gap-2">
                <BrtStickerTag tone="ink">ISSUE #09</BrtStickerTag>
                <span
                  style={{ fontFamily: "var(--brt-font-mono)" }}
                  className="text-xs font-extrabold uppercase tracking-wider"
                >
                  {isZh ? "独立印刷数字志 · 5 分钟阅读" : "RAW DIGITAL ZINE · 5 MIN READ"}
                </span>
              </div>
              <BrtSticker kind="barcode" className="h-8 w-12" />
            </div>

            <div className="space-y-6 p-5 sm:p-8">
              {/* Title & Upvote Stamp Row */}
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <BrtStickerTag tone="cyan">DESIGN MANIFESTO</BrtStickerTag>
                    <BrtStickerTag tone="mint" tilt="right">
                      OPEN THREAD
                    </BrtStickerTag>
                  </div>
                  <h1
                    style={{ fontFamily: "var(--brt-font-display)" }}
                    className="text-2xl leading-[1.12] font-extrabold tracking-tight sm:text-4xl"
                  >
                    {isZh
                      ? "为什么柔和渐变让产品千篇一律，而硬边与粗墨重拾性格？"
                      : "Why Soft Gradients Made Software Forgettable—And Hard Ink Brought Soul Back"}
                  </h1>
                </div>

                {/* Big Mechanical Upvote Stamp */}
                <button
                  type="button"
                  onClick={toggleArticleVote}
                  data-pressed={articleVoted ? "true" : undefined}
                  style={{
                    backgroundColor: articleVoted ? "var(--brt-mint)" : "var(--brt-yellow)",
                    color: "#111111",
                  }}
                  className="brt-pressable brt-focusable flex shrink-0 cursor-pointer flex-row items-center justify-center gap-2 rounded-[6px] px-4 py-3 sm:flex-col sm:min-w-[84px]"
                >
                  <ArrowBigUp size={24} strokeWidth={2.5} fill={articleVoted ? "#111111" : "none"} />
                  <span
                    style={{ fontFamily: "var(--brt-font-mono)" }}
                    className="text-lg font-extrabold tabular-nums"
                  >
                    {articleVotes}
                  </span>
                </button>
              </div>

              {/* Editorial Body Prose */}
              <div className="space-y-4 text-[15px] font-medium leading-relaxed text-[var(--brt-ink)]">
                <p>
                  {isZh
                    ? "过去十年，无数产品仪表盘收敛成了同一种安全模板：1px 浅灰描边、模糊弥散的投影、淡紫微蓝的渐变按钮。它看起来礼貌、体面，但也让人在关掉标签页三秒后彻底忘却。"
                    : "Over the past decade, software converged into one polite default: whisper-thin gray borders, cloudy shadows, and safe lavender gradients. Polite—and completely forgettable three seconds after closing the tab."}
                </p>

                {/* Bold Acid Yellow Pull Quote */}
                <blockquote
                  style={{ backgroundColor: "var(--brt-yellow)", color: "#111111" }}
                  className="brt-box-sm rounded-[4px] p-4 sm:p-5"
                >
                  <p
                    style={{ fontFamily: "var(--brt-font-display)" }}
                    className="text-base font-extrabold leading-snug sm:text-lg"
                  >
                    {isZh
                      ? "「真正的新粗野主义不是杂乱无章，而是把结构、边界与操作反馈毫无掩饰地摊开在阳光下——你一眼就知道哪里能按、按下有多干脆。」"
                      : "“Real Neo-Brutalism isn’t visual chaos—it is radical structural honesty. Every boundary is unmistakable, and every press snaps cleanly into its own shadow.”"}
                  </p>
                </blockquote>

                <p className="text-[var(--brt-ink-secondary)]">
                  {isZh
                    ? "关键秘诀藏在比例里：用 65% 的暖米白新闻纸或漫画炭黑稳住视觉呼吸，再把酸性黄、电光青与薄荷绿当成贴纸盖章在关键决策点上。"
                    : "The discipline lives in proportion: let 65% warm newsprint or comic charcoal carry calm reading rhythm, then stamp Acid Yellow, Electric Cyan, and Mint only where action matters."}
                </p>
              </div>

              {/* Sticker Reaction Bar + Bookmark */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t-[2.5px] border-[var(--brt-border-ink)] pt-5">
                <div className="flex flex-wrap items-center gap-2">
                  {reactions.map((rx) => (
                    <BrtButton
                      key={rx.id}
                      size="sm"
                      shadowSize="sm"
                      variant={rx.active ? rx.tone : "paper"}
                      pressed={rx.active}
                      onClick={() => toggleReaction(rx.id)}
                    >
                      <span>{rx.emoji}</span>
                      <span>{isZh ? rx.labelZh : rx.labelEn}</span>
                      <span
                        style={{ fontFamily: "var(--brt-font-mono)" }}
                        className="tabular-nums"
                      >
                        {rx.count}
                      </span>
                    </BrtButton>
                  ))}
                </div>

                <BrtButton
                  size="sm"
                  shadowSize="sm"
                  variant={bookmarked ? "violet" : "paper"}
                  pressed={bookmarked}
                  onClick={() => setBookmarked((b) => !b)}
                >
                  <BrtIcon icon={Bookmark} size="xs" />
                  {bookmarked ? (isZh ? "已收藏" : "SAVED") : isZh ? "收藏本期" : "SAVE"}
                </BrtButton>
              </div>
            </div>
          </BrtCard>
        </article>

        {/* COMMUNITY FEEDBACK THREAD */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2
              style={{ fontFamily: "var(--brt-font-display)" }}
              className="flex items-center gap-2 text-xl font-extrabold"
            >
              <BrtIcon icon={MessageSquare} size="md" />
              {isZh ? `社区热评 (${comments.length})` : `COMMUNITY THREAD (${comments.length})`}
            </h2>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "hot", zh: "最热", en: "HOTTEST" },
                  { id: "new", zh: "最新", en: "NEWEST" },
                  { id: "maker", zh: "主创回复", en: "MAKERS" },
                ] as const
              ).map((tab) => (
                <BrtButton
                  key={tab.id}
                  size="sm"
                  shadowSize="sm"
                  variant={sortMode === tab.id ? "cyan" : "paper"}
                  pressed={sortMode === tab.id}
                  onClick={() => setSortMode(tab.id)}
                >
                  {isZh ? tab.zh : tab.en}
                </BrtButton>
              ))}
            </div>
          </div>

          {/* Live Comment Composer */}
          <form onSubmit={handlePostComment}>
            <BrtCard tone="surface" shadow="md" className="space-y-3.5 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--brt-font-mono)" }}
                  className="text-xs font-extrabold uppercase"
                >
                  {isZh ? "贴一张你的观点贴纸" : "STAMP YOUR TAKE"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(["idea", "praise", "critique"] as CommentTag[]).map((tg) => (
                    <BrtButton
                      key={tg}
                      size="sm"
                      shadowSize="sm"
                      variant={draftTag === tg ? tagToneMap[tg].tone : "paper"}
                      pressed={draftTag === tg}
                      onClick={() => setDraftTag(tg)}
                      className="h-7 px-2.5 text-[11px]"
                    >
                      {isZh ? tagToneMap[tg].zh : tagToneMap[tg].en}
                    </BrtButton>
                  ))}
                </div>
              </div>

              <textarea
                rows={3}
                value={draftText}
                onChange={(e) => setDraftText(e.target.value)}
                placeholder={
                  isZh
                    ? "写下你对新粗野主义界面手感的真实体验…"
                    : "Drop your unfiltered feedback on Neo-Brutalist UI craft…"
                }
                style={{ backgroundColor: "var(--brt-bg)", color: "var(--brt-ink)" }}
                className="brt-box-sm w-full resize-none rounded-[4px] p-3 text-sm font-semibold placeholder:text-[var(--brt-ink-muted)] focus:bg-[var(--brt-yellow)] focus:text-[#111111] focus:placeholder:text-[#444440] focus:outline-none"
              />

              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-xs font-bold text-[var(--brt-ink-muted)]">
                  <Sparkles size={13} />
                  {isZh ? "实时发布至下方讨论串" : "Posts live into the feed below"}
                </span>
                <BrtButton type="submit" size="sm" variant="yellow">
                  <BrtIcon icon={Send} size="xs" />
                  {isZh ? "盖章发送" : "POST STAMP"}
                </BrtButton>
              </div>
            </BrtCard>
          </form>

          {/* Comment Cards */}
          <div className="space-y-4">
            {visibleComments.map((item) => {
              const tg = tagToneMap[item.tag];
              return (
                <BrtCard
                  key={item.id}
                  tone="surface"
                  shadow="md"
                  className={`p-4 sm:p-5 ${item.isMaker ? "border-l-[6px]" : ""}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        style={{
                          backgroundColor:
                            item.avatarTone === "cyan"
                              ? "var(--brt-cyan)"
                              : item.avatarTone === "yellow"
                                ? "var(--brt-yellow)"
                                : item.avatarTone === "mint"
                                  ? "var(--brt-mint)"
                                  : "var(--brt-violet)",
                          color: "#111111",
                          fontFamily: "var(--brt-font-display)",
                        }}
                        className="brt-box-sm flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] text-base font-extrabold"
                      >
                        {item.author.slice(0, 1).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="truncate text-sm font-extrabold">{item.author}</span>
                          {item.isMaker ? (
                            <BrtStickerTag tone="yellow">
                              <Zap size={10} strokeWidth={2.8} />
                              MAKER
                            </BrtStickerTag>
                          ) : null}
                          <BrtStickerTag tone={tg.tone}>
                            {isZh ? tg.zh : tg.en}
                          </BrtStickerTag>
                        </div>
                        <div
                          style={{ fontFamily: "var(--brt-font-mono)" }}
                          className="text-[11px] font-bold text-[var(--brt-ink-muted)]"
                        >
                          {item.handle} · {isZh ? item.timeZh : item.timeEn}
                        </div>
                      </div>
                    </div>

                    <BrtButton
                      size="sm"
                      shadowSize="sm"
                      variant={item.voted ? "mint" : "paper"}
                      pressed={item.voted}
                      onClick={() => toggleCommentVote(item.id)}
                      className="shrink-0"
                    >
                      <ArrowBigUp
                        size={15}
                        strokeWidth={2.5}
                        fill={item.voted ? "#111111" : "none"}
                      />
                      <span
                        style={{ fontFamily: "var(--brt-font-mono)" }}
                        className="tabular-nums"
                      >
                        {item.votes}
                      </span>
                    </BrtButton>
                  </div>

                  <p className="mt-3.5 text-sm font-medium leading-relaxed text-[var(--brt-ink)]">
                    {isZh ? item.bodyZh : item.bodyEn}
                  </p>
                </BrtCard>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
