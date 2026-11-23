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
      "把每一期独立印刷志直接连同源文件打包直卖太爽了！以前总被平台算法藏在折叠页里，现在读者点进来一眼就能支持创作者。",
    bodyEn:
      "Bundling every indie zine issue with raw source files for direct checkout is huge. Instead of fighting algorithmic feeds, readers can back makers in one click.",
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
      "回复 @kiraprint：非常赞同！下周起我们还会开放实体小志与数字礼包联合发货，创作者可在后台一键导出印厂清单。",
    bodyEn:
      "Replying to @kiraprint: 100%! Next week we are opening hybrid print + digital drop bundles so indie presses can export print-house manifests in one click.",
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
      "希望下期专刊能聊聊独立发行定价策略：怎么平衡早鸟贴纸福利、限量实体版与数字订阅的收入结构。",
    bodyEn:
      "Would love next issue to unpack indie pricing tiers—how small studios balance early-bird drops, limited print runs, and recurring reader clubs.",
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
              style={{ backgroundColor: "var(--brt-yellow)", color: "var(--brt-on-pop)" }}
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
                    color: "var(--brt-on-pop)",
                  }}
                  className="brt-pressable brt-focusable flex shrink-0 cursor-pointer flex-row items-center justify-center gap-2 rounded-[6px] px-4 py-3 sm:flex-col sm:min-w-[84px]"
                >
                  <ArrowBigUp size={24} strokeWidth={2.5} fill={articleVoted ? "var(--brt-on-pop)" : "none"} />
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
                    ? "过去十年，无数创作者把作品交给千篇一律的大平台模板：温和、客套，却让人在关掉页面三秒后彻底忘却作者是谁。独立出版物正在把辨识度重新夺回自己手里。"
                    : "Over the past decade, independent work was squeezed into polite, identical feed templates—safe enough to ignore three seconds after closing the tab. Indie publishers are taking voice and identity back."}
                </p>

                {/* Bold Acid Yellow Pull Quote */}
                <blockquote
                  style={{ backgroundColor: "var(--brt-yellow)", color: "var(--brt-on-pop)" }}
                  className="brt-box-sm rounded-[4px] p-4 sm:p-5"
                >
                  <p
                    style={{ fontFamily: "var(--brt-font-display)" }}
                    className="text-base font-extrabold leading-snug sm:text-lg"
                  >
                    {isZh
                      ? "「真正有力的独立作品不是刻意喧哗，而是把态度、价格与创作者署名坦诚地摆在读者眼前——一眼就能记住你。」"
                      : "“Unmistakable indie publishing isn’t noise—it is radical honesty. Readers know who made it, why it matters, and how to back it directly.”"}
                  </p>
                </blockquote>

                <p className="text-[var(--brt-ink-secondary)]">
                  {isZh
                    ? "秘诀在于克制而精准的编排：留足呼吸感让故事好读，把最亮眼的撞色贴纸与行动按钮留给真正值得点击的瞬间。"
                    : "The craft lives in pacing: give the story room to breathe on honest paper stock, then reserve loud color stamps for moments that earn real attention."}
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
                    ? "写下你对本期独立创作者专刊的真实想法…"
                    : "Drop your unfiltered take on this indie zine issue…"
                }
                style={{ backgroundColor: "var(--brt-bg)", color: "var(--brt-ink)" }}
                className="brt-box-sm w-full resize-none rounded-[4px] p-3 text-sm font-semibold placeholder:text-[var(--brt-ink-muted)] focus:bg-[var(--brt-yellow)] focus:text-[var(--brt-on-pop)] focus:placeholder:text-[var(--brt-on-pop-muted)] focus:outline-none"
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
                          color: "var(--brt-on-pop)",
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
                        fill={item.voted ? "var(--brt-on-pop)" : "none"}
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
