import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  MessageCircle,
  Send,
  Share2,
} from "lucide-react";
import * as React from "react";
import {
  RedNoteMark,
  XHS_NOTES,
  XhsActionStat,
  XhsBadge,
  XhsButton,
  XhsIcon,
  XhsNoteArt,
  type XhsCommentItem,
} from "../primitives";

export default function XiaohongshuNoteDetail({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [noteIdx, setNoteIdx] = React.useState(0);
  const note = XHS_NOTES[noteIdx];

  const [slideIdx, setSlideIdx] = React.useState(0);
  const [followed, setFollowed] = React.useState(false);
  const [liked, setLiked] = React.useState(true);
  const [collected, setCollected] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [customComments, setCustomComments] = React.useState<Record<string, XhsCommentItem[]>>({});
  const [commentLikes, setCommentLikes] = React.useState<Record<string, boolean>>({});
  const [sharedNotice, setSharedNotice] = React.useState(false);

  const selectNote = (idx: number) => {
    setNoteIdx(idx);
    setSlideIdx(0);
    setSharedNotice(false);
  };

  const allComments = [...(customComments[note.id] ?? []), ...note.comments];

  const handleReply = (e: React.FormEvent) => {
    e.preventDefault();
    const content = draft.trim();
    if (!content) return;
    const item: XhsCommentItem = {
      id: `reply-${Date.now()}`,
      author: isZh ? "小书童" : "Reader",
      avatarBg: "#ff2442",
      location: { zh: "上海", en: "Shanghai" },
      time: { zh: "刚刚", en: "Just now" },
      body: { zh: content, en: content },
      likes: 0,
    };
    setCustomComments((prev) => ({
      ...prev,
      [note.id]: [item, ...(prev[note.id] ?? [])],
    }));
    setDraft("");
  };

  return (
    <div
      className="min-h-full px-4 pt-6 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--xhs-bg-canvas)",
        color: "var(--xhs-ink)",
        fontFamily: "var(--xhs-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Switcher Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span style={{ color: "var(--xhs-primary)" }}>
              <RedNoteMark className="h-7 w-7" />
            </span>
            <span
              className="text-[16px] font-semibold"
              style={{ fontFamily: "var(--xhs-font-display)" }}
            >
              {isZh ? "图文笔记详情" : "Note Detail Reader"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {XHS_NOTES.slice(0, 4).map((item, idx) => {
              const active = idx === noteIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectNote(idx)}
                  className="xhs-control cursor-pointer px-3 py-1 text-[12.5px] font-medium"
                  style={{
                    borderRadius: "var(--xhs-radius-pill)",
                    backgroundColor: active ? "var(--xhs-primary-soft)" : "var(--xhs-bg-pill)",
                    color: active ? "var(--xhs-primary-text)" : "var(--xhs-ink-secondary)",
                    border: `1px solid ${active ? "var(--xhs-primary-border)" : "transparent"}`,
                  }}
                >
                  {item.author}
                </button>
              );
            })}
          </div>
        </div>

        {/* Iconic Split Note Reader Container */}
        <div
          className="grid overflow-hidden border lg:grid-cols-[1.15fr_1fr]"
          style={{
            borderRadius: "var(--xhs-radius-modal)",
            backgroundColor: "var(--xhs-bg-elevated)",
            borderColor: "var(--xhs-border)",
            boxShadow: "var(--xhs-shadow-card)",
          }}
        >
          {/* Left: Visual Carousel & Frame Selector */}
          <div
            className="flex flex-col justify-between p-4 sm:p-5"
            style={{ backgroundColor: "var(--xhs-bg-surface)" }}
          >
            <div className="relative overflow-hidden" style={{ borderRadius: "var(--xhs-radius-card)" }}>
              <XhsNoteArt
                theme={note.theme}
                aspect="4/5"
                slideIndex={slideIdx}
                badge={`${slideIdx + 1} / ${note.slideCount}`}
              />

              <button
                type="button"
                aria-label={isZh ? "上一张" : "Previous slide"}
                onClick={() => setSlideIdx((s) => (s - 1 + note.slideCount) % note.slideCount)}
                className="xhs-control absolute top-1/2 left-3 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
                style={{ backgroundColor: "rgba(18,18,18,0.48)", color: "#ffffff" }}
              >
                <XhsIcon icon={ChevronLeft} size="sm" />
              </button>
              <button
                type="button"
                aria-label={isZh ? "下一张" : "Next slide"}
                onClick={() => setSlideIdx((s) => (s + 1) % note.slideCount)}
                className="xhs-control absolute top-1/2 right-3 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
                style={{ backgroundColor: "rgba(18,18,18,0.48)", color: "#ffffff" }}
              >
                <XhsIcon icon={ChevronRight} size="sm" />
              </button>
            </div>

            {/* Thumbnail Strip + Soft Camera Recipe Pill */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {Array.from({ length: note.slideCount }).map((_, idx) => {
                  const selected = idx === slideIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`Frame ${idx + 1}`}
                      className="xhs-control h-11 w-11 cursor-pointer overflow-hidden border-2"
                      style={{
                        borderRadius: "var(--xhs-radius-sm)",
                        borderColor: selected ? "var(--xhs-primary)" : "transparent",
                        opacity: selected ? 1 : 0.65,
                      }}
                    >
                      <XhsNoteArt theme={note.theme} aspect="1/1" slideIndex={idx} />
                    </button>
                  );
                })}
              </div>

              <XhsBadge tone="neutral">
                <XhsIcon icon={Camera} size="xs" />
                <span className="xhs-tabular font-mono text-[11px]">35mm · f/2.0 · ISO 200</span>
              </XhsBadge>
            </div>
          </div>

          {/* Right: Author Bar, Editorial Essay, Tags & Live Comments */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Author Header */}
              <div
                className="flex items-center justify-between gap-3 border-b px-5 py-4"
                style={{ borderColor: "var(--xhs-border)" }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[14px] font-semibold text-white"
                    style={{ backgroundColor: note.avatarBg }}
                  >
                    {note.author.slice(0, 1)}
                  </span>
                  <div>
                    <div className="text-[14.5px] font-semibold">{note.author}</div>
                    <div
                      className="flex items-center gap-1 text-[12px]"
                      style={{ color: "var(--xhs-ink-muted)" }}
                    >
                      <XhsIcon icon={MapPin} size="xs" />
                      <span>{isZh ? note.location.zh : note.location.en}</span>
                      <span>·</span>
                      <span className="font-mono text-[11px]">{note.authorHandle}</span>
                    </div>
                  </div>
                </div>

                <XhsButton
                  variant={followed ? "outline" : "primary"}
                  size="sm"
                  onClick={() => setFollowed((v) => !v)}
                >
                  {followed ? (isZh ? "已关注" : "Following") : isZh ? "关注" : "Follow"}
                </XhsButton>
              </div>

              {/* Editorial Note Body */}
              <div className="space-y-4 px-5 py-5">
                <h1
                  className="text-[19px] font-semibold leading-[1.4]"
                  style={{ fontFamily: "var(--xhs-font-display)", color: "var(--xhs-ink)" }}
                >
                  {isZh ? note.title.zh : note.title.en}
                </h1>

                <div
                  className="space-y-3 text-[14.5px] leading-[1.75]"
                  style={{ color: "var(--xhs-ink-body)" }}
                >
                  {(isZh ? note.body.zh : note.body.en).map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {/* Clickable Hashtag Pills */}
                <div className="flex flex-wrap gap-2">
                  {(isZh ? note.tags.zh : note.tags.en).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 text-[12.5px] font-medium"
                      style={{
                        borderRadius: "var(--xhs-radius-pill)",
                        backgroundColor: "var(--xhs-primary-soft)",
                        color: "var(--xhs-primary-text)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="text-[12px]" style={{ color: "var(--xhs-ink-muted)" }}>
                  {isZh
                    ? `编辑于 ${note.publishedAt.zh} · ${note.location.zh}`
                    : `Edited ${note.publishedAt.en} · ${note.location.en}`}
                </div>

                {/* Comments List */}
                <div className="space-y-3.5 border-t pt-4" style={{ borderColor: "var(--xhs-border)" }}>
                  <div className="text-[13px] font-medium" style={{ color: "var(--xhs-ink-muted)" }}>
                    {isZh ? `共 ${allComments.length} 条评论` : `${allComments.length} Comments`}
                  </div>

                  {allComments.map((item) => {
                    const isUp = Boolean(commentLikes[item.id]);
                    return (
                      <div key={item.id} className="xhs-fade-up flex items-start gap-2.5">
                        <span
                          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                          style={{ backgroundColor: item.avatarBg }}
                        >
                          {item.author.slice(0, 1)}
                        </span>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div
                            className="text-[12.5px] font-medium"
                            style={{ color: "var(--xhs-ink-secondary)" }}
                          >
                            {item.author}
                          </div>
                          <p className="text-[13.5px] leading-[1.58]" style={{ color: "var(--xhs-ink-body)" }}>
                            {isZh ? item.body.zh : item.body.en}
                          </p>
                          <div className="text-[11.5px]" style={{ color: "var(--xhs-ink-muted)" }}>
                            {isZh
                              ? `${item.time.zh} · ${item.location.zh}`
                              : `${item.time.en} · ${item.location.en}`}
                          </div>
                        </div>
                        <button
                          type="button"
                          aria-label={isZh ? "赞这条评论" : "Like comment"}
                          onClick={() =>
                            setCommentLikes((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                          }
                          className="xhs-control flex cursor-pointer flex-col items-center gap-0.5 pt-1 text-[11px]"
                          style={{ color: isUp ? "var(--xhs-primary)" : "var(--xhs-ink-muted)" }}
                        >
                          <Heart size={14} fill={isUp ? "currentColor" : "none"} aria-hidden="true" />
                          <span className="xhs-tabular">{item.likes + (isUp ? 1 : 0)}</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky Bottom Engagement & Reply Bar */}
            <div
              className="space-y-3 border-t px-5 py-3.5"
              style={{ borderColor: "var(--xhs-border)", backgroundColor: "var(--xhs-bg-elevated)" }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-5">
                  <XhsActionStat
                    kind="like"
                    active={liked}
                    count={note.likes + (liked ? 1 : 0)}
                    label={isZh ? "点赞" : "Like"}
                    onClick={() => setLiked((v) => !v)}
                  />
                  <XhsActionStat
                    kind="collect"
                    active={collected}
                    count={note.collects + (collected ? 1 : 0)}
                    label={isZh ? "收藏" : "Collect"}
                    onClick={() => setCollected((v) => !v)}
                  />
                  <span
                    className="xhs-tabular inline-flex items-center gap-1 text-[13px]"
                    style={{ color: "var(--xhs-ink-muted)" }}
                  >
                    <XhsIcon icon={MessageCircle} size="sm" />
                    <span>{allComments.length}</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSharedNotice(true)}
                  className="xhs-control inline-flex cursor-pointer items-center gap-1.5 text-[12.5px] font-medium"
                  style={{ color: sharedNotice ? "var(--xhs-success-ink)" : "var(--xhs-ink-secondary)" }}
                >
                  <XhsIcon icon={Share2} size="xs" />
                  <span>
                    {sharedNotice ? (isZh ? "已复制链接" : "Link copied") : isZh ? "分享" : "Share"}
                  </span>
                </button>
              </div>

              <form onSubmit={handleReply} className="flex items-center gap-2">
                <div
                  className="xhs-ring flex flex-1 items-center px-3.5"
                  style={{
                    borderRadius: "var(--xhs-radius-pill)",
                    backgroundColor: "var(--xhs-bg-pill)",
                    border: "1px solid var(--xhs-border)",
                  }}
                >
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={isZh ? "写下你的想法，友善互动…" : "Share a kind thought…"}
                    className="h-9 min-w-0 flex-1 bg-transparent text-[13px] focus:outline-none"
                    style={{ color: "var(--xhs-ink)" }}
                  />
                </div>
                <XhsButton type="submit" variant="primary" size="sm" disabled={!draft.trim()}>
                  <XhsIcon icon={Send} size="xs" />
                  <span>{isZh ? "发送" : "Post"}</span>
                </XhsButton>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
