import {
  Bookmark,
  Check,
  ChevronDown,
  MoreHorizontal,
  Plus,
  Search,
  Share2,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import * as React from "react";
import {
  PNT_SAMPLE_PINS,
  PinBoardLoomMark,
  PntArtPlate,
  PntBadge,
  PntButton,
  PntIcon,
  PntPillTab,
  type PntPinRecord,
} from "../primitives";

const CATEGORIES: Array<{
  id: "all" | PntPinRecord["category"];
  zh: string;
  en: string;
}> = [
  { id: "all", zh: "全部灵感", en: "For You" },
  { id: "ceramics", zh: "陶艺器皿", en: "Ceramics" },
  { id: "interior", zh: "空间建筑", en: "Interior" },
  { id: "botanical", zh: "植物标本", en: "Botanical" },
  { id: "editorial", zh: "平面排版", en: "Editorial" },
  { id: "textiles", zh: "织物肌理", en: "Textiles" },
];

const QUICK_BOARDS = ["Warm Ceramics", "Quiet Architecture", "Editorial Print", "Studio Mood"];

export default function PinterestGestaltLandingExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<"all" | PntPinRecord["category"]>("all");
  const [targetBoard, setTargetBoard] = React.useState(QUICK_BOARDS[0]);
  const [savedIds, setSavedIds] = React.useState<Record<string, string>>({
    "pin-poster": "Editorial Print",
  });
  const [toast, setToast] = React.useState<string | null>(null);

  const filteredPins = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return PNT_SAMPLE_PINS.filter((pin) => {
      if (category !== "all" && pin.category !== category) return false;
      if (!q) return true;
      const haystack = [
        pin.title.zh,
        pin.title.en,
        pin.creator,
        pin.board,
        ...pin.tags.zh,
        ...pin.tags.en,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, query]);

  const handleToggleSave = (pin: PntPinRecord) => {
    setSavedIds((prev) => {
      const next = { ...prev };
      if (next[pin.id]) {
        delete next[pin.id];
        setToast(isZh ? `已从「${prev[pin.id]}」取消保存` : `Removed from "${prev[pin.id]}"`);
      } else {
        next[pin.id] = targetBoard;
        setToast(
          isZh
            ? `已保存「${pin.title.zh}」到 ${targetBoard}`
            : `Saved "${pin.title.en}" to ${targetBoard}`
        );
      }
      return next;
    });
  };

  const savedCount = Object.keys(savedIds).length;

  return (
    <div
      style={{
        backgroundColor: "var(--pnt-bg-canvas)",
        color: "var(--pnt-ink)",
        fontFamily: "var(--pnt-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      {/* Top Gestalt Pill Navigation & Search Header */}
      <header
        style={{
          backgroundColor: "var(--pnt-bg-canvas)",
          borderBottom: "1px solid var(--pnt-border)",
        }}
        className="sticky top-0 z-20 px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3">
          <div className="flex shrink-0 items-center gap-2">
            <PinBoardLoomMark className="h-8 w-8" />
            <span
              style={{ fontFamily: "var(--pnt-font-display)" }}
              className="text-base font-extrabold tracking-tight"
            >
              {isZh ? "织板灵感墙" : "PinBoard Loom"}
            </span>
          </div>

          {/* Search Pill */}
          <div
            style={{
              backgroundColor: "var(--pnt-bg-pill)",
              borderRadius: "var(--pnt-radius-pill)",
              border: "1.5px solid transparent",
            }}
            className="pnt-input-ring flex h-11 min-w-[200px] flex-1 items-center gap-2.5 px-4"
          >
            <PntIcon icon={Search} size="sm" className="opacity-65" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isZh
                  ? "搜索赤陶、拱门光影、植物版画或织物配色…"
                  : "Search terracotta, concrete arches, botanical prints…"
              }
              style={{ color: "var(--pnt-ink)" }}
              className="w-full min-w-0 bg-transparent text-sm outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={isZh ? "清空搜索" : "Clear search"}
                style={{ backgroundColor: "var(--pnt-bg-pill-hover)", color: "var(--pnt-ink)" }}
                className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full"
              >
                <PntIcon icon={X} size="xs" />
              </button>
            ) : null}
          </div>

          {/* Active Save Target & CTA */}
          <div className="flex shrink-0 items-center gap-2">
            <label className="sr-only" htmlFor="pnt-quick-board-select">
              {isZh ? "默认收藏画板" : "Quick-save board"}
            </label>
            <div
              style={{
                backgroundColor: "var(--pnt-bg-pill)",
                borderRadius: "var(--pnt-radius-pill)",
              }}
              className="relative hidden items-center sm:inline-flex"
            >
              <select
                id="pnt-quick-board-select"
                value={targetBoard}
                onChange={(e) => setTargetBoard(e.target.value)}
                style={{ color: "var(--pnt-ink)" }}
                className="h-10 cursor-pointer appearance-none bg-transparent pr-8 pl-3.5 text-xs font-semibold outline-none"
              >
                {QUICK_BOARDS.map((b) => (
                  <option key={b} value={b} style={{ color: "#111111" }}>
                    {b}
                  </option>
                ))}
              </select>
              <PntIcon
                icon={ChevronDown}
                size="xs"
                className="pointer-events-none absolute right-3 opacity-70"
              />
            </div>

            <PntButton variant="red" size="md">
              <PntIcon icon={Plus} size="sm" />
              <span>{isZh ? "创建 Pin" : "Create"}</span>
            </PntButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* Visual Topic Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <PntPillTab
                key={cat.id}
                active={category === cat.id}
                onClick={() => setCategory(cat.id)}
              >
                {isZh ? cat.zh : cat.en}
              </PntPillTab>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <PntBadge tone="red" className="pnt-tabular">
              <PntIcon icon={Bookmark} size="xs" />
              {savedCount} {isZh ? "已藏" : "Saved"}
            </PntBadge>
            <span
              style={{ color: "var(--pnt-ink-muted)" }}
              className="pnt-tabular hidden items-center gap-1 text-xs font-medium sm:inline-flex"
            >
              <PntIcon icon={SlidersHorizontal} size="xs" />
              {filteredPins.length} {isZh ? "条结果" : "pins"}
            </span>
          </div>
        </div>

        {/* Live Save Toast */}
        {toast ? (
          <div
            role="status"
            style={{
              backgroundColor: "var(--pnt-dark-pill)",
              color: "var(--pnt-ink-on-dark-pill)",
              borderRadius: "var(--pnt-radius-pill)",
            }}
            className="pnt-card-rise flex items-center justify-between gap-3 px-4 py-2.5 text-xs font-semibold"
          >
            <span className="flex items-center gap-2 truncate">
              <PntIcon icon={Sparkles} size="xs" />
              <span className="truncate">{toast}</span>
            </span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="shrink-0 cursor-pointer underline-offset-2 hover:underline"
            >
              {isZh ? "知道了" : "Dismiss"}
            </button>
          </div>
        ) : null}

        {/* Staggered Visual Masonry Feed */}
        {filteredPins.length === 0 ? (
          <div
            style={{
              backgroundColor: "var(--pnt-bg-subtle)",
              borderRadius: "var(--pnt-radius-xl)",
              border: "1px solid var(--pnt-border)",
            }}
            className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center"
          >
            <PinBoardLoomMark className="h-10 w-10" />
            <h2 style={{ fontFamily: "var(--pnt-font-display)" }} className="text-lg font-bold">
              {isZh ? "暂无匹配的视觉灵感" : "No visual pins match that search"}
            </h2>
            <p style={{ color: "var(--pnt-ink-secondary)" }} className="max-w-sm text-xs">
              {isZh
                ? "尝试清除关键词或切回「全部灵感」重新浏览陶艺、建筑与植物画板。"
                : "Clear your query or switch back to For You to browse all curated art plates."}
            </p>
            <PntButton
              variant="red"
              size="sm"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              {isZh ? "恢复全部灵感流" : "Reset Discovery Feed"}
            </PntButton>
          </div>
        ) : (
          <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-4">
            {filteredPins.map((pin) => {
              const savedBoard = savedIds[pin.id];
              const isSaved = Boolean(savedBoard);
              return (
                <article
                  key={pin.id}
                  className="pnt-card-rise group mb-4 break-inside-avoid space-y-2"
                >
                  {/* 16px Rounded Visual Pin Card with Smooth Hover Quick-Save Overlay */}
                  <div
                    style={{
                      borderRadius: "var(--pnt-radius-md)",
                      backgroundColor: "var(--pnt-bg-subtle)",
                    }}
                    className="relative overflow-hidden"
                  >
                    <PntArtPlate theme={pin.theme} aspect={pin.aspect} />

                    {/* Desktop Hover / Focus-Within Scrim Overlay */}
                    <div
                      style={{ backgroundColor: "var(--pnt-scrim)" }}
                      className="pnt-pin-overlay absolute inset-0 flex flex-col justify-between p-3 opacity-0 focus-within:opacity-100 group-hover:opacity-100"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{
                            backgroundColor: "rgba(17, 17, 17, 0.65)",
                            color: "#ffffff",
                            borderRadius: "var(--pnt-radius-pill)",
                          }}
                          className="max-w-[125px] truncate px-2.5 py-1 text-[11px] font-semibold backdrop-blur-xs"
                        >
                          {savedBoard ?? targetBoard}
                        </span>
                        <PntButton
                          variant={isSaved ? "dark" : "red"}
                          size="sm"
                          onClick={() => handleToggleSave(pin)}
                          className={isSaved ? "pnt-save-pop" : ""}
                        >
                          {isSaved ? <PntIcon icon={Check} size="xs" /> : null}
                          {isSaved ? (isZh ? "已保存" : "Saved") : isZh ? "保存" : "Save"}
                        </PntButton>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          {pin.swatches.slice(0, 3).map((hex) => (
                            <span
                              key={hex}
                              style={{ backgroundColor: hex }}
                              className="h-4 w-4 rounded-full ring-2 ring-white/80"
                              title={hex}
                            />
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label={isZh ? "分享作品" : "Share pin"}
                            onClick={() =>
                              setToast(
                                isZh
                                  ? `已复制「${pin.title.zh}」灵感链接`
                                  : `Copied link to "${pin.title.en}"`
                              )
                            }
                            style={{ backgroundColor: "rgba(255,255,255,0.92)", color: "#111111" }}
                            className="pnt-pill-motion flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                          >
                            <PntIcon icon={Share2} size="xs" />
                          </button>
                          <button
                            type="button"
                            aria-label={isZh ? "查看相似灵感" : "Explore similar pins"}
                            onClick={() => {
                              setCategory(pin.category);
                              setToast(
                                isZh
                                  ? `已展开「${pin.board}」同风格灵感`
                                  : `Filtered feed to similar "${pin.board}" ideas`
                              );
                            }}
                            style={{ backgroundColor: "rgba(255,255,255,0.92)", color: "#111111" }}
                            className="pnt-pill-motion flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                          >
                            <PntIcon icon={MoreHorizontal} size="xs" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quiet Pin Metadata & Touch-Friendly Mobile Save Trigger */}
                  <div className="flex items-start justify-between gap-2 px-1">
                    <div className="min-w-0 space-y-0.5">
                      <h3 className="truncate text-[13px] font-semibold leading-snug">
                        {isZh ? pin.title.zh : pin.title.en}
                      </h3>
                      <div
                        style={{ color: "var(--pnt-ink-muted)" }}
                        className="pnt-tabular flex items-center gap-1.5 text-[11px]"
                      >
                        <span className="truncate">{pin.creator}</span>
                        <span>·</span>
                        <span>{(pin.saves + (isSaved ? 1 : 0)).toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleSave(pin)}
                      style={{
                        backgroundColor: isSaved ? "var(--pnt-dark-pill)" : "var(--pnt-bg-pill)",
                        color: isSaved ? "var(--pnt-ink-on-dark-pill)" : "var(--pnt-red-text)",
                        borderRadius: "var(--pnt-radius-pill)",
                      }}
                      className="pnt-pill-motion pnt-focus-ring shrink-0 cursor-pointer px-2.5 py-1 text-[11px] font-bold sm:hidden"
                    >
                      {isSaved ? (isZh ? "已藏" : "Saved") : isZh ? "保存" : "Save"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
