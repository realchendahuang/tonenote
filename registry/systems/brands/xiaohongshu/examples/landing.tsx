import {
  Bell,
  ChevronLeft,
  ChevronRight,
  Compass,
  MessageCircle,
  PlusSquare,
  Send,
  Share2,
  User,
  X,
} from "lucide-react";
import * as React from "react";
import {
  RedNoteMark,
  XHS_CATEGORIES,
  XHS_NOTES,
  XhsActionStat,
  XhsButton,
  XhsCategoryChip,
  XhsIcon,
  XhsNoteArt,
  XhsSearchPill,
  type XhsCommentItem,
  type XhsNoteItem,
} from "../primitives";

export default function XiaohongshuExploreLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState<"explore" | "publish" | "notify" | "me">("explore");
  const [category, setCategory] = React.useState<string>("recommend");
  const [query, setQuery] = React.useState("");
  const [likedIds, setLikedIds] = React.useState<Record<string, boolean>>({ "xhs-1": true, "xhs-4": true });
  const [collectedIds, setCollectedIds] = React.useState<Record<string, boolean>>({ "xhs-2": true });
  const [followedAuthors, setFollowedAuthors] = React.useState<Record<string, boolean>>({});
  const [selectedNote, setSelectedNote] = React.useState<XhsNoteItem | null>(null);
  const [slideIdx, setSlideIdx] = React.useState(0);
  const [commentDraft, setCommentDraft] = React.useState("");
  const [extraComments, setExtraComments] = React.useState<Record<string, XhsCommentItem[]>>({});

  const visibleNotes = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return XHS_NOTES.filter((note) => {
      const catMatch = category === "recommend" || note.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      const hay = `${note.title.zh} ${note.title.en} ${note.author} ${note.tags.zh.join(" ")} ${note.tags.en.join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [category, query]);

  const toggleLike = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCollect = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setCollectedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openNote = (note: XhsNoteItem) => {
    setSelectedNote(note);
    setSlideIdx(0);
    setCommentDraft("");
  };

  const submitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedNote || !commentDraft.trim()) return;
    const text = commentDraft.trim();
    const next: XhsCommentItem = {
      id: `new-${Date.now()}`,
      author: isZh ? "我" : "You",
      avatarBg: "#ff2442",
      location: { zh: "上海", en: "Shanghai" },
      time: { zh: "刚刚", en: "Just now" },
      body: { zh: text, en: text },
      likes: 0,
    };
    setExtraComments((prev) => ({
      ...prev,
      [selectedNote.id]: [next, ...(prev[selectedNote.id] ?? [])],
    }));
    setCommentDraft("");
  };

  const modalComments = selectedNote
    ? [...(extraComments[selectedNote.id] ?? []), ...selectedNote.comments]
    : [];

  return (
    <div
      className="min-h-full pb-24"
      style={{
        backgroundColor: "var(--xhs-bg-canvas)",
        color: "var(--xhs-ink)",
        fontFamily: "var(--xhs-font-sans)",
      }}
    >
      {/* Top Pure White Header with Centered #F7F7F7 Pill Search */}
      <header
        className="sticky top-0 z-20 border-b px-4 py-3 sm:px-6"
        style={{
          backgroundColor: "var(--xhs-bg-canvas)",
          borderColor: "var(--xhs-border-subtle)",
        }}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span style={{ color: "var(--xhs-primary)" }}>
              <RedNoteMark className="h-8 w-8" />
            </span>
            <span
              className="text-[18px] font-bold tracking-[-0.02em]"
              style={{ fontFamily: "var(--xhs-font-display)", color: "var(--xhs-ink)" }}
            >
              {isZh ? "小红书" : "RED"}
            </span>
          </div>

          <XhsSearchPill
            value={query}
            onChange={setQuery}
            placeholder={isZh ? "搜索手冲咖啡、极简桌搭、初秋穿搭" : "Search pour-over, minimal desk, autumn OOTD"}
            className="w-full max-w-md"
          />

          <div className="hidden items-center gap-2 sm:flex">
            <XhsButton variant="ghost" size="sm">
              {isZh ? "创作中心" : "Creator"}
            </XhsButton>
            <XhsButton variant="primary" size="sm">
              {isZh ? "登录" : "Sign in"}
            </XhsButton>
          </div>
        </div>
      </header>

      {/* Main Layout: Slim Left Rail + Masonry Explore Feed */}
      <div className="mx-auto flex max-w-6xl gap-6 px-4 pt-4 sm:px-6">
        {/* Left Navigation Rail (Desktop) */}
        <aside className="hidden w-[188px] shrink-0 space-y-1.5 pt-1 md:block">
          {(
            [
              { id: "explore", icon: Compass, zh: "发现", en: "Explore" },
              { id: "publish", icon: PlusSquare, zh: "发布", en: "Publish" },
              { id: "notify", icon: Bell, zh: "通知", en: "Updates" },
              { id: "me", icon: User, zh: "我", en: "Profile" },
            ] as const
          ).map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className="xhs-control flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-[15px]"
                style={{
                  borderRadius: "var(--xhs-radius-pill)",
                  backgroundColor: active ? "var(--xhs-bg-pill)" : "transparent",
                  color: active ? "var(--xhs-ink)" : "var(--xhs-ink-secondary)",
                  fontWeight: active ? 600 : 400,
                }}
              >
                <XhsIcon icon={item.icon} size="md" />
                <span>{isZh ? item.zh : item.en}</span>
              </button>
            );
          })}

          <div
            className="mt-6 space-y-2.5 border-t pt-5"
            style={{ borderColor: "var(--xhs-border)" }}
          >
            <p className="px-3 text-[12px] leading-[1.55]" style={{ color: "var(--xhs-ink-muted)" }}>
              {isZh
                ? "点击任意图文卡片，可打开双栏笔记详情并实时点赞评论。"
                : "Click any card to open the split-pane note detail modal."}
            </p>
          </div>
        </aside>

        {/* Right Feed Stage */}
        <main className="min-w-0 flex-1 space-y-4">
          {/* Horizontal Category Chip Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {XHS_CATEGORIES.map((cat) => (
              <XhsCategoryChip
                key={cat.id}
                active={category === cat.id}
                onClick={() => setCategory(cat.id)}
              >
                {isZh ? cat.zh : cat.en}
              </XhsCategoryChip>
            ))}
          </div>

          {/* Multi-Column Asymmetric Masonry Waterfall */}
          {visibleNotes.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center space-y-3 py-16 text-center"
              style={{
                borderRadius: "var(--xhs-radius-card)",
                backgroundColor: "var(--xhs-bg-surface)",
              }}
            >
              <p className="text-[14px]" style={{ color: "var(--xhs-ink-muted)" }}>
                {isZh ? "没有找到匹配的笔记，试试其他关键词" : "No matching notes found — try another topic"}
              </p>
              <XhsButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setCategory("recommend");
                }}
              >
                {isZh ? "查看全部推荐" : "Show all notes"}
              </XhsButton>
            </div>
          ) : (
            <div className="columns-2 gap-4 space-y-5 lg:columns-3 xl:columns-4">
              {visibleNotes.map((note) => {
                const isLiked = Boolean(likedIds[note.id]);
                const likeTotal = note.likes + (isLiked ? 1 : 0);
                return (
                  <article
                    key={note.id}
                    className="break-inside-avoid space-y-2.5"
                  >
                    <button
                      type="button"
                      onClick={() => openNote(note)}
                      className="xhs-card-hover block w-full cursor-pointer overflow-hidden border text-left focus-visible:outline-none"
                      style={{
                        borderRadius: "var(--xhs-radius-card)",
                        borderColor: "var(--xhs-border-subtle)",
                      }}
                    >
                      <XhsNoteArt
                        theme={note.theme}
                        aspect={note.aspect}
                        badge={note.slideCount > 1 ? `1/${note.slideCount}` : undefined}
                      />
                    </button>

                    <div className="space-y-2 px-1">
                      <button
                        type="button"
                        onClick={() => openNote(note)}
                        className="line-clamp-2 cursor-pointer text-left text-[14px] font-medium leading-[1.45] hover:opacity-80"
                        style={{ color: "var(--xhs-ink)" }}
                      >
                        {isZh ? note.title.zh : note.title.en}
                      </button>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <span
                            className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold text-white"
                            style={{ backgroundColor: note.avatarBg }}
                            aria-hidden="true"
                          >
                            {note.author.slice(0, 1)}
                          </span>
                          <span
                            className="truncate text-[12px]"
                            style={{ color: "var(--xhs-ink-muted)" }}
                          >
                            {note.author}
                          </span>
                        </div>

                        <XhsActionStat
                          kind="like"
                          compact
                          active={isLiked}
                          count={likeTotal}
                          label={isZh ? "点赞笔记" : "Like note"}
                          onClick={(e) => toggleLike(note.id, e)}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>
      </div>

      {/* Interactive Split-Pane Note Detail Modal */}
      {selectedNote ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isZh ? selectedNote.title.zh : selectedNote.title.en}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          style={{ backgroundColor: "rgba(18, 18, 18, 0.54)" }}
          onClick={() => setSelectedNote(null)}
        >
          <div
            className="xhs-fade-up grid max-h-[88vh] w-full max-w-4xl overflow-hidden border md:grid-cols-[1.15fr_1fr]"
            style={{
              borderRadius: "var(--xhs-radius-modal)",
              backgroundColor: "var(--xhs-bg-elevated)",
              borderColor: "var(--xhs-border)",
              boxShadow: "var(--xhs-shadow-modal)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Visual Carousel Pane */}
            <div
              className="relative flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: "var(--xhs-bg-surface)" }}
            >
              <XhsNoteArt
                theme={selectedNote.theme}
                aspect="4/5"
                slideIndex={slideIdx}
                badge={`${slideIdx + 1}/${selectedNote.slideCount}`}
                className="max-h-[420px] md:max-h-none md:h-full"
              />

              <button
                type="button"
                aria-label={isZh ? "上一张图" : "Previous image"}
                onClick={() =>
                  setSlideIdx((i) => (i - 1 + selectedNote.slideCount) % selectedNote.slideCount)
                }
                className="xhs-control absolute left-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                style={{ backgroundColor: "rgba(18,18,18,0.45)", color: "#ffffff" }}
              >
                <XhsIcon icon={ChevronLeft} size="sm" />
              </button>
              <button
                type="button"
                aria-label={isZh ? "下一张图" : "Next image"}
                onClick={() => setSlideIdx((i) => (i + 1) % selectedNote.slideCount)}
                className="xhs-control absolute right-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                style={{ backgroundColor: "rgba(18,18,18,0.45)", color: "#ffffff" }}
              >
                <XhsIcon icon={ChevronRight} size="sm" />
              </button>

              <div className="absolute bottom-3 flex items-center gap-1.5">
                {Array.from({ length: selectedNote.slideCount }).map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setSlideIdx(idx)}
                    className="h-1.5 cursor-pointer rounded-full transition-all"
                    style={{
                      width: idx === slideIdx ? "16px" : "6px",
                      backgroundColor: idx === slideIdx ? "#ffffff" : "rgba(255,255,255,0.48)",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Right Editorial Prose + Comment Stream */}
            <div className="flex max-h-[88vh] flex-col">
              {/* Author Header */}
              <div
                className="flex items-center justify-between gap-2 border-b px-5 py-3.5"
                style={{ borderColor: "var(--xhs-border)" }}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold text-white"
                    style={{ backgroundColor: selectedNote.avatarBg }}
                  >
                    {selectedNote.author.slice(0, 1)}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-semibold">{selectedNote.author}</div>
                    <div className="text-[11.5px]" style={{ color: "var(--xhs-ink-muted)" }}>
                      {isZh ? selectedNote.location.zh : selectedNote.location.en}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <XhsButton
                    variant={followedAuthors[selectedNote.author] ? "outline" : "primary"}
                    size="sm"
                    onClick={() =>
                      setFollowedAuthors((prev) => ({
                        ...prev,
                        [selectedNote.author]: !prev[selectedNote.author],
                      }))
                    }
                  >
                    {followedAuthors[selectedNote.author]
                      ? isZh
                        ? "已关注"
                        : "Following"
                      : isZh
                        ? "关注"
                        : "Follow"}
                  </XhsButton>
                  <button
                    type="button"
                    aria-label={isZh ? "关闭详情" : "Close modal"}
                    onClick={() => setSelectedNote(null)}
                    className="xhs-control inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                    style={{ backgroundColor: "var(--xhs-bg-pill)", color: "var(--xhs-ink-secondary)" }}
                  >
                    <XhsIcon icon={X} size="sm" />
                  </button>
                </div>
              </div>

              {/* Scrollable Note Body & Comments */}
              <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
                <h2
                  className="text-[17px] font-semibold leading-[1.42]"
                  style={{ fontFamily: "var(--xhs-font-display)", color: "var(--xhs-ink)" }}
                >
                  {isZh ? selectedNote.title.zh : selectedNote.title.en}
                </h2>
                <div className="space-y-2.5 text-[14px] leading-[1.72]" style={{ color: "var(--xhs-ink-body)" }}>
                  {(isZh ? selectedNote.body.zh : selectedNote.body.en).map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 text-[13px]" style={{ color: "var(--xhs-primary-text)" }}>
                  {(isZh ? selectedNote.tags.zh : selectedNote.tags.en).map((tag) => (
                    <span key={tag} className="font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="text-[12px]" style={{ color: "var(--xhs-ink-muted)" }}>
                  {isZh
                    ? `${selectedNote.publishedAt.zh} · IP 属地 ${selectedNote.location.zh}`
                    : `${selectedNote.publishedAt.en} · ${selectedNote.location.en}`}
                </div>

                {/* Comment Stream */}
                <div className="space-y-3 border-t pt-4" style={{ borderColor: "var(--xhs-border)" }}>
                  <div className="text-[12.5px] font-medium" style={{ color: "var(--xhs-ink-muted)" }}>
                    {isZh ? `共 ${modalComments.length} 条评论` : `${modalComments.length} comments`}
                  </div>
                  {modalComments.length === 0 ? (
                    <p className="text-[13px]" style={{ color: "var(--xhs-ink-muted)" }}>
                      {isZh ? "抢先留下第一条温暖评论吧" : "Start the conversation with the first comment"}
                    </p>
                  ) : (
                    modalComments.map((item) => (
                      <div key={item.id} className="flex gap-2.5">
                        <span
                          className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                          style={{ backgroundColor: item.avatarBg }}
                        >
                          {item.author.slice(0, 1)}
                        </span>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="text-[12.5px] font-medium" style={{ color: "var(--xhs-ink-secondary)" }}>
                            {item.author}
                          </div>
                          <p className="text-[13.5px] leading-[1.55]" style={{ color: "var(--xhs-ink-body)" }}>
                            {isZh ? item.body.zh : item.body.en}
                          </p>
                          <div className="text-[11.5px]" style={{ color: "var(--xhs-ink-muted)" }}>
                            {isZh ? `${item.time.zh} · ${item.location.zh}` : `${item.time.en} · ${item.location.en}`}
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Sticky Footer Action + Comment Composer */}
              <div
                className="space-y-2.5 border-t px-5 py-3"
                style={{ borderColor: "var(--xhs-border)", backgroundColor: "var(--xhs-bg-elevated)" }}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <XhsActionStat
                      kind="like"
                      active={Boolean(likedIds[selectedNote.id])}
                      count={selectedNote.likes + (likedIds[selectedNote.id] ? 1 : 0)}
                      label={isZh ? "点赞" : "Like"}
                      onClick={() => toggleLike(selectedNote.id)}
                    />
                    <XhsActionStat
                      kind="collect"
                      active={Boolean(collectedIds[selectedNote.id])}
                      count={selectedNote.collects + (collectedIds[selectedNote.id] ? 1 : 0)}
                      label={isZh ? "收藏" : "Collect"}
                      onClick={() => toggleCollect(selectedNote.id)}
                    />
                    <span
                      className="xhs-tabular inline-flex items-center gap-1 text-[13px]"
                      style={{ color: "var(--xhs-ink-muted)" }}
                    >
                      <XhsIcon icon={MessageCircle} size="sm" />
                      <span>{modalComments.length}</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label={isZh ? "分享笔记" : "Share note"}
                    className="xhs-control inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                    style={{ color: "var(--xhs-ink-secondary)" }}
                  >
                    <XhsIcon icon={Share2} size="sm" />
                  </button>
                </div>

                <form onSubmit={submitComment} className="flex items-center gap-2">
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
                      value={commentDraft}
                      onChange={(e) => setCommentDraft(e.target.value)}
                      placeholder={isZh ? "说点什么…" : "Add a comment…"}
                      className="h-9 min-w-0 flex-1 bg-transparent text-[13px] focus:outline-none"
                      style={{ color: "var(--xhs-ink)" }}
                    />
                  </div>
                  <XhsButton
                    type="submit"
                    variant="primary"
                    size="sm"
                    disabled={!commentDraft.trim()}
                  >
                    <XhsIcon icon={Send} size="xs" />
                    <span>{isZh ? "发送" : "Send"}</span>
                  </XhsButton>
                </form>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
