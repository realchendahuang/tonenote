import {
  ArrowRightLeft,
  FolderPlus,
  Grid,
  Lock,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  PNT_SAMPLE_PINS,
  PinBoardLoomMark,
  PntArtPlate,
  type PntArtTheme,
  PntBadge,
  PntButton,
  PntCard,
  PntIcon,
  PntPillTab,
  PntTextField,
} from "../primitives";

interface BoardCollage {
  id: string;
  name: { zh: string; en: string };
  section: "studio" | "home" | "print";
  secret: boolean;
  collaborators: number;
  updated: { zh: string; en: string };
  themes: [PntArtTheme, PntArtTheme, PntArtTheme];
  pinIds: string[];
}

const INITIAL_BOARDS: BoardCollage[] = [
  {
    id: "b-ceramics",
    name: { zh: "暖调陶艺与茶器", en: "Warm Ceramics & Tea" },
    section: "studio",
    secret: false,
    collaborators: 3,
    updated: { zh: "2 小时前", en: "2h ago" },
    themes: ["terracotta-vessel", "matcha-ritual", "amber-lamp"],
    pinIds: ["pin-terracotta", "pin-matcha"],
  },
  {
    id: "b-architecture",
    name: { zh: "光影建筑与石灰墙", en: "Quiet Architecture" },
    section: "home",
    secret: false,
    collaborators: 2,
    updated: { zh: "昨天", en: "Yesterday" },
    themes: ["concrete-arch", "courtyard-sun", "indigo-loom"],
    pinIds: ["pin-arch", "pin-courtyard"],
  },
  {
    id: "b-editorial",
    name: { zh: "网格版画与植物志", en: "Editorial & Herbarium" },
    section: "print",
    secret: true,
    collaborators: 1,
    updated: { zh: "3 天前", en: "3d ago" },
    themes: ["poster-grid", "botanical-press", "indigo-loom"],
    pinIds: ["pin-poster", "pin-botanical"],
  },
  {
    id: "b-lighting",
    name: { zh: "中古灯光与织物", en: "Mid-Century Glow" },
    section: "home",
    secret: false,
    collaborators: 4,
    updated: { zh: "本周", en: "This week" },
    themes: ["amber-lamp", "indigo-loom", "terracotta-vessel"],
    pinIds: ["pin-lamp", "pin-indigo"],
  },
];

export default function PinterestGestaltWorkspaceExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [boards, setBoards] = React.useState<BoardCollage[]>(INITIAL_BOARDS);
  const [selectedBoardId, setSelectedBoardId] = React.useState<string>("b-ceramics");
  const [sectionFilter, setSectionFilter] = React.useState<"all" | "studio" | "home" | "print">(
    "all"
  );
  const [onlySecret, setOnlySecret] = React.useState(false);
  const [searchTerm, setSearchTerm] = React.useState("");
  const [creating, setCreating] = React.useState(false);
  const [newBoardName, setNewBoardName] = React.useState("");
  const [createError, setCreateError] = React.useState<string | null>(null);

  const visibleBoards = React.useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return boards.filter((b) => {
      if (sectionFilter !== "all" && b.section !== sectionFilter) return false;
      if (onlySecret && !b.secret) return false;
      if (!q) return true;
      return (
        b.name.zh.toLowerCase().includes(q) ||
        b.name.en.toLowerCase().includes(q) ||
        b.section.includes(q)
      );
    });
  }, [boards, sectionFilter, onlySecret, searchTerm]);

  const activeBoard = boards.find((b) => b.id === selectedBoardId) ?? boards[0];

  const handleResetFilters = () => {
    setSectionFilter("all");
    setOnlySecret(false);
    setSearchTerm("");
  };

  const handleMovePin = (pinId: string, toBoardId: string) => {
    setBoards((prev) =>
      prev.map((board) => {
        if (board.id === activeBoard.id) {
          return { ...board, pinIds: board.pinIds.filter((id) => id !== pinId) };
        }
        if (board.id === toBoardId && !board.pinIds.includes(pinId)) {
          return { ...board, pinIds: [...board.pinIds, pinId] };
        }
        return board;
      })
    );
  };

  const handleCreateBoard = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newBoardName.trim();
    if (cleaned.length < 2) {
      setCreateError(
        isZh ? "请输入至少 2 个字的画板名称。" : "Enter at least 2 characters for the board name."
      );
      return;
    }
    const created: BoardCollage = {
      id: `b-${Date.now()}`,
      name: { zh: cleaned, en: cleaned },
      section: "studio",
      secret: false,
      collaborators: 1,
      updated: { zh: "刚刚", en: "Just now" },
      themes: ["botanical-press", "terracotta-vessel", "poster-grid"],
      pinIds: ["pin-botanical"],
    };
    setBoards((prev) => [created, ...prev]);
    setSelectedBoardId(created.id);
    setNewBoardName("");
    setCreateError(null);
    setCreating(false);
    handleResetFilters();
  };

  const activePins = PNT_SAMPLE_PINS.filter((p) => activeBoard.pinIds.includes(p.id));
  const otherBoards = boards.filter((b) => b.id !== activeBoard.id);

  return (
    <div
      style={{
        backgroundColor: "var(--pnt-bg-canvas)",
        color: "var(--pnt-ink)",
        fontFamily: "var(--pnt-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden px-4 py-6 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Studio Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <PinBoardLoomMark className="h-9 w-9" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--pnt-font-display)" }}
                className="text-xl font-extrabold tracking-tight sm:text-2xl"
              >
                {isZh ? "画板拼贴整理台" : "Board Collage Organizer"}
              </h1>
              <p
                style={{ color: "var(--pnt-ink-secondary)" }}
                className="pnt-tabular text-xs sm:text-sm"
              >
                {isZh
                  ? `${boards.length} 个精选画板 · 支持跨板整理、私密隔离与三拼预览`
                  : `${boards.length} curated boards · Cross-board sorting, secret privacy & 3-tile collages`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PntButton variant="gray" size="md" onClick={() => setOnlySecret((s) => !s)}>
              <PntIcon icon={Lock} size="xs" />
              {onlySecret
                ? isZh
                  ? "仅看私密中"
                  : "Secret Only"
                : isZh
                  ? "筛选私密板"
                  : "Secret Filter"}
            </PntButton>
            <PntButton variant="red" size="md" onClick={() => setCreating((c) => !c)}>
              <PntIcon icon={FolderPlus} size="sm" />
              {isZh ? "新建画板" : "New Board"}
            </PntButton>
          </div>
        </div>

        {/* Inline Board Creation Drawer */}
        {creating ? (
          <PntCard elevated className="pnt-card-rise p-5">
            <form
              onSubmit={handleCreateBoard}
              className="flex flex-col gap-3 sm:flex-row sm:items-end"
            >
              <PntTextField
                label={isZh ? "新画板主题名称" : "New Board Title"}
                placeholder={isZh ? "例如：秋季亚麻与木作灵感" : "e.g. Autumn Linen & Timber"}
                value={newBoardName}
                onChange={(e) => {
                  setNewBoardName(e.target.value);
                  if (createError) setCreateError(null);
                }}
                error={createError}
                className="flex-1"
              />
              <div className="flex items-center gap-2">
                <PntButton type="button" variant="gray" onClick={() => setCreating(false)}>
                  {isZh ? "取消" : "Cancel"}
                </PntButton>
                <PntButton type="submit" variant="red">
                  <PntIcon icon={Plus} size="xs" />
                  {isZh ? "创建画板" : "Create"}
                </PntButton>
              </div>
            </form>
          </PntCard>
        ) : null}

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", zh: "全部画板", en: "All Boards" },
                { id: "studio", zh: "手作器物", en: "Studio" },
                { id: "home", zh: "建筑居住", en: "Architecture" },
                { id: "print", zh: "平面印刷", en: "Editorial" },
              ] as const
            ).map((tab) => (
              <PntPillTab
                key={tab.id}
                active={sectionFilter === tab.id}
                onClick={() => setSectionFilter(tab.id)}
              >
                {isZh ? tab.zh : tab.en}
              </PntPillTab>
            ))}
          </div>

          <div
            style={{
              backgroundColor: "var(--pnt-bg-pill)",
              borderRadius: "var(--pnt-radius-pill)",
              border: "1.5px solid transparent",
            }}
            className="pnt-input-ring flex h-10 w-full items-center gap-2 px-3.5 sm:w-64"
          >
            <PntIcon icon={Search} size="xs" className="opacity-65" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                isZh
                  ? "搜索画板（输入不存在词测试空态）"
                  : "Filter boards (type gibberish for empty state)"
              }
              style={{ color: "var(--pnt-ink)" }}
              className="w-full min-w-0 bg-transparent text-xs outline-none"
            />
          </div>
        </div>

        {/* 3-Tile Rounded Board Collage Grid OR Empty-State Recovery */}
        {visibleBoards.length === 0 ? (
          <PntCard className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
            <div
              style={{
                backgroundColor: "var(--pnt-bg-pill)",
                color: "var(--pnt-ink-secondary)",
              }}
              className="flex h-12 w-12 items-center justify-center rounded-full"
            >
              <PntIcon icon={Grid} size="lg" />
            </div>
            <h2 style={{ fontFamily: "var(--pnt-font-display)" }} className="text-lg font-bold">
              {isZh ? "没有找到符合条件的画板" : "No boards match your current filters"}
            </h2>
            <p
              style={{ color: "var(--pnt-ink-secondary)" }}
              className="max-w-md text-xs leading-relaxed"
            >
              {isZh
                ? "当前关键词或「私密画板」筛选结果为空。你可以一键恢复全部画板，或立刻新建一个主题画板。"
                : "Your active search query or Secret filter returned zero boards. Reset filters to restore your collages or create a new board."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <PntButton variant="red" size="sm" onClick={handleResetFilters}>
                <PntIcon icon={RotateCcw} size="xs" />
                {isZh ? "重置全部筛选" : "Reset All Filters"}
              </PntButton>
              <PntButton variant="gray" size="sm" onClick={() => setCreating(true)}>
                <PntIcon icon={FolderPlus} size="xs" />
                {isZh ? "新建画板" : "Create Board"}
              </PntButton>
            </div>
          </PntCard>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleBoards.map((board) => {
              const isSelected = board.id === activeBoard.id;
              return (
                <button
                  key={board.id}
                  type="button"
                  onClick={() => setSelectedBoardId(board.id)}
                  style={{
                    borderRadius: "var(--pnt-radius-lg)",
                    border: isSelected ? "2px solid var(--pnt-red)" : "1px solid var(--pnt-border)",
                    backgroundColor: "var(--pnt-bg-card)",
                  }}
                  className="pnt-focus-ring group flex min-w-0 cursor-pointer flex-col overflow-hidden p-2.5 text-left transition-transform hover:-translate-y-0.5"
                >
                  {/* Signature 3-Tile Board Collage (1 Large Left + 2 Stacked Right) */}
                  <div
                    style={{ borderRadius: "var(--pnt-radius-md)" }}
                    className="grid h-36 w-full grid-cols-3 gap-0.5 overflow-hidden"
                  >
                    <div className="col-span-2 h-full overflow-hidden">
                      <PntArtPlate theme={board.themes[0]} aspect="square" className="h-full" />
                    </div>
                    <div className="col-span-1 flex h-full flex-col gap-0.5">
                      <div className="h-1/2 overflow-hidden">
                        <PntArtPlate theme={board.themes[1]} aspect="square" className="h-full" />
                      </div>
                      <div className="h-1/2 overflow-hidden">
                        <PntArtPlate theme={board.themes[2]} aspect="square" className="h-full" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-2.5 space-y-1 px-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-bold">
                        {isZh ? board.name.zh : board.name.en}
                      </span>
                      {board.secret ? (
                        <PntIcon icon={Lock} size="xs" className="opacity-65" />
                      ) : null}
                    </div>
                    <div
                      style={{ color: "var(--pnt-ink-muted)" }}
                      className="pnt-tabular flex items-center justify-between text-[11px]"
                    >
                      <span>
                        {board.pinIds.length} {isZh ? "条灵感" : "Pins"} ·{" "}
                        {isZh ? board.updated.zh : board.updated.en}
                      </span>
                      <span className="inline-flex items-center gap-0.5">
                        <PntIcon icon={Users} size="xs" />
                        {board.collaborators}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Board Organizer Panel */}
        <PntCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  style={{ fontFamily: "var(--pnt-font-display)" }}
                  className="text-lg font-extrabold"
                >
                  {isZh ? activeBoard.name.zh : activeBoard.name.en}
                </h2>
                <PntBadge tone={activeBoard.secret ? "warning" : "positive"}>
                  {activeBoard.secret
                    ? isZh
                      ? "私密画板"
                      : "Secret"
                    : isZh
                      ? "公开画板"
                      : "Public"}
                </PntBadge>
              </div>
              <p style={{ color: "var(--pnt-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "点击下方按钮将灵感一键整理移动至其他画板。"
                  : "Organize pins by moving items seamlessly into adjacent boards."}
              </p>
            </div>
            <PntBadge tone="neutral" className="pnt-tabular">
              <PntIcon icon={Sparkles} size="xs" />
              {activePins.length} {isZh ? "项内容" : "items"}
            </PntBadge>
          </div>

          {activePins.length === 0 ? (
            <div
              style={{
                backgroundColor: "var(--pnt-bg-subtle)",
                borderRadius: "var(--pnt-radius-md)",
              }}
              className="flex flex-col items-center justify-center gap-2.5 px-4 py-10 text-center"
            >
              <p style={{ color: "var(--pnt-ink-secondary)" }} className="text-xs font-medium">
                {isZh
                  ? "该画板中的灵感已全部移出。点击下方按钮重新补充精选样板。"
                  : "All pins in this board have been moved elsewhere. Restore sample pins to continue."}
              </p>
              <PntButton variant="gray" size="sm" onClick={() => setBoards(INITIAL_BOARDS)}>
                <PntIcon icon={RotateCcw} size="xs" />
                {isZh ? "恢复初始画板数据" : "Restore Sample Pins"}
              </PntButton>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {activePins.map((pin) => {
                const moveTarget = otherBoards[0];
                return (
                  <div
                    key={pin.id}
                    style={{
                      backgroundColor: "var(--pnt-bg-subtle)",
                      borderRadius: "var(--pnt-radius-md)",
                      border: "1px solid var(--pnt-border)",
                    }}
                    className="flex min-w-0 items-center gap-3.5 p-3"
                  >
                    <div
                      style={{ borderRadius: "var(--pnt-radius-sm)" }}
                      className="h-20 w-20 shrink-0 overflow-hidden"
                    >
                      <PntArtPlate theme={pin.theme} aspect="square" className="h-full" />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="truncate text-sm font-bold">
                        {isZh ? pin.title.zh : pin.title.en}
                      </div>
                      <div className="flex flex-wrap items-center gap-1">
                        {(isZh ? pin.tags.zh : pin.tags.en).map((tag) => (
                          <PntBadge key={tag} tone="neutral">
                            {tag}
                          </PntBadge>
                        ))}
                      </div>
                      {moveTarget ? (
                        <div className="pt-0.5">
                          <PntButton
                            variant="gray"
                            size="sm"
                            onClick={() => handleMovePin(pin.id, moveTarget.id)}
                          >
                            <PntIcon icon={ArrowRightLeft} size="xs" />
                            <span className="truncate">
                              {isZh
                                ? `移至「${moveTarget.name.zh}」`
                                : `Move to ${moveTarget.name.en}`}
                            </span>
                          </PntButton>
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </PntCard>
      </div>
    </div>
  );
}
