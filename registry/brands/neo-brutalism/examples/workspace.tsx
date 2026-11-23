import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  Plus,
  Rocket,
  Search,
  Zap,
} from "lucide-react";
import {
  BrtButton,
  BrtCard,
  BrtIcon,
  BrtMark,
  BrtProgressBar,
  BrtStickerTag,
  type BrtTone,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type ColumnId = "backlog" | "building" | "shipped";
type PriorityId = "p0" | "p1" | "p2";

interface SprintTask {
  id: string;
  titleZh: string;
  titleEn: string;
  tagZh: string;
  tagEn: string;
  priority: PriorityId;
  column: ColumnId;
  points: number;
}

const INITIAL_TASKS: SprintTask[] = [
  {
    id: "T-01",
    titleZh: "上线创作者主页新品滚动横幅",
    titleEn: "Ship storefront drop ticker banner",
    tagZh: "前端",
    tagEn: "UI",
    priority: "p0",
    column: "shipped",
    points: 3,
  },
  {
    id: "T-02",
    titleZh: "上线独立创作者 95% 自动分账",
    titleEn: "Enable 95% creator instant splits",
    tagZh: "支付",
    tagEn: "PAYOUT",
    priority: "p0",
    column: "building",
    points: 5,
  },
  {
    id: "T-03",
    titleZh: "绘制 6 枚独立印刷志首发贴纸",
    titleEn: "Illustrate 6 launch-edition zine stickers",
    tagZh: "设计",
    tagEn: "ART",
    priority: "p1",
    column: "shipped",
    points: 2,
  },
  {
    id: "T-04",
    titleZh: "给定价页加上按年/按月机械开关",
    titleEn: "Add mechanical billing toggle",
    tagZh: "增长",
    tagEn: "GROWTH",
    priority: "p1",
    column: "building",
    points: 3,
  },
  {
    id: "T-05",
    titleZh: "撰写 Product Hunt 首发宣言贴",
    titleEn: "Draft launch-day manifesto post",
    tagZh: "传播",
    tagEn: "LAUNCH",
    priority: "p1",
    column: "backlog",
    points: 2,
  },
  {
    id: "T-06",
    titleZh: "导出创作者邮箱 CSV 一键接口",
    titleEn: "Build 1-click buyer CSV export",
    tagZh: "数据",
    tagEn: "DATA",
    priority: "p2",
    column: "backlog",
    points: 3,
  },
  {
    id: "T-07",
    titleZh: "校验创作者结账页多币种汇率显示",
    titleEn: "Verify multi-currency storefront checkout",
    tagZh: "QA",
    tagEn: "QA",
    priority: "p2",
    column: "shipped",
    points: 2,
  },
];

const PRIORITY_META: Record<PriorityId, { label: string; tone: BrtTone; next: PriorityId }> = {
  p0: { label: "P0 BLOCKER", tone: "coral", next: "p1" },
  p1: { label: "P1 LAUNCH", tone: "yellow", next: "p2" },
  p2: { label: "P2 POLISH", tone: "cyan", next: "p0" },
};

const COLUMNS: { id: ColumnId; zh: string; en: string; headerTone: BrtTone }[] = [
  { id: "backlog", zh: "待启动 · BACKLOG", en: "BACKLOG", headerTone: "violet" },
  { id: "building", zh: "冲刺中 · BUILDING", en: "BUILDING", headerTone: "yellow" },
  { id: "shipped", zh: "已交付 · SHIPPED", en: "SHIPPED", headerTone: "mint" },
];

export default function NeoBrutalismWorkspaceExample({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";

  const [tasks, setTasks] = React.useState<SprintTask[]>(INITIAL_TASKS);
  const [filterPriority, setFilterPriority] = React.useState<"all" | PriorityId>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [newTitle, setNewTitle] = React.useState("");
  const [newPriority, setNewPriority] = React.useState<PriorityId>("p1");

  const shippedCount = tasks.filter((t) => t.column === "shipped").length;
  const completionPct = tasks.length > 0 ? Math.round((shippedCount / tasks.length) * 100) : 0;

  const filteredTasks = tasks.filter((t) => {
    if (filterPriority !== "all" && t.priority !== filterPriority) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const hay = `${t.id} ${t.titleZh} ${t.titleEn} ${t.tagZh} ${t.tagEn}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const cyclePriority = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, priority: PRIORITY_META[t.priority].next } : t
      )
    );
  };

  const moveCard = (id: string, dir: -1 | 1) => {
    const order: ColumnId[] = ["backlog", "building", "shipped"];
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const idx = order.indexOf(t.column);
        const nextIdx = Math.max(0, Math.min(order.length - 1, idx + dir));
        return { ...t, column: order[nextIdx] };
      })
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    const nextNum = String(tasks.length + 1).padStart(2, "0");
    setTasks((prev) => [
      {
        id: `T-${nextNum}`,
        titleZh: trimmed,
        titleEn: trimmed,
        tagZh: "新增",
        tagEn: "NEW",
        priority: newPriority,
        column: "backlog",
        points: 2,
      },
      ...prev,
    ]);
    setNewTitle("");
  };

  return (
    <div className="brt-canvas brt-dot-grid min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Launch Sprint Banner */}
        <BrtCard tone="surface" shadow="lg" className="p-5 sm:p-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3.5">
              <BrtMark className="h-10 w-10 shrink-0" />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1
                    style={{ fontFamily: "var(--brt-font-display)" }}
                    className="text-xl font-extrabold uppercase sm:text-2xl"
                  >
                    {isZh ? "SHIPBOARD // 独立发布看板" : "SHIPBOARD // LAUNCH SPRINT"}
                  </h1>
                  <BrtStickerTag tone="coral">SPRINT #14</BrtStickerTag>
                </div>
                <p className="text-xs font-semibold text-[var(--brt-ink-secondary)]">
                  {isZh
                    ? "点击卡片上的优先级贴纸可直接切换 P0/P1/P2，点击箭头推进交付并实时拉满进度条。"
                    : "Click any priority sticker to cycle P0/P1/P2, and move cards right to push launch progress."}
                </p>
              </div>
            </div>

            <div className="w-full lg:max-w-xs">
              <BrtProgressBar
                value={completionPct}
                tone={completionPct >= 75 ? "mint" : "yellow"}
                label={
                  isZh
                    ? `发布完成度 (${shippedCount}/${tasks.length})`
                    : `SHIPPED (${shippedCount}/${tasks.length})`
                }
              />
            </div>
          </div>
        </BrtCard>

        {/* Filter Chips + Quick Add Bar */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Search & Priority Filters */}
          <BrtCard tone="surface" shadow="sm" className="flex flex-wrap items-center gap-2.5 p-3.5 lg:col-span-6">
            <div className="relative min-w-[160px] flex-1">
              <Search
                size={15}
                strokeWidth={2.5}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--brt-ink-muted)]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isZh ? "搜索任务或标签…" : "Filter cards…"}
                aria-label={isZh ? "搜索任务" : "Filter cards"}
                style={{ backgroundColor: "var(--brt-bg)", color: "var(--brt-ink)" }}
                className="brt-box-sm w-full rounded-[4px] py-1.5 pr-3 pl-9 text-xs font-bold focus:bg-[var(--brt-yellow)] focus:text-[var(--brt-on-pop)] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(["all", "p0", "p1", "p2"] as const).map((p) => (
                <BrtButton
                  key={p}
                  size="sm"
                  shadowSize="sm"
                  variant={
                    filterPriority === p
                      ? p === "all"
                        ? "ink"
                        : PRIORITY_META[p].tone
                      : "paper"
                  }
                  pressed={filterPriority === p}
                  onClick={() => setFilterPriority(p)}
                >
                  {p === "all" ? (isZh ? "全部" : "ALL") : p.toUpperCase()}
                </BrtButton>
              ))}
            </div>
          </BrtCard>

          {/* Quick-Add Form */}
          <form
            onSubmit={handleAddTask}
            className="brt-box-sm flex flex-wrap items-center gap-2 rounded-[6px] bg-[var(--brt-surface)] p-3.5 lg:col-span-6"
          >
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder={isZh ? "输入新发布任务…" : "Drop a new sprint task…"}
              aria-label={isZh ? "新任务标题" : "New task title"}
              style={{ backgroundColor: "var(--brt-bg)", color: "var(--brt-ink)" }}
              className="brt-box-sm min-w-[150px] flex-1 rounded-[4px] px-3 py-1.5 text-xs font-bold focus:bg-[var(--brt-yellow)] focus:text-[var(--brt-on-pop)] focus:outline-none"
            />
            <BrtButton
              size="sm"
              shadowSize="sm"
              variant={PRIORITY_META[newPriority].tone}
              onClick={() => setNewPriority(PRIORITY_META[newPriority].next)}
            >
              {newPriority.toUpperCase()}
            </BrtButton>
            <BrtButton type="submit" size="sm" shadowSize="sm" variant="mint">
              <BrtIcon icon={Plus} size="xs" />
              {isZh ? "添加卡片" : "ADD CARD"}
            </BrtButton>
          </form>
        </div>

        {/* 3-Column Neo-Brutalist Kanban Board */}
        <div className="grid gap-5 lg:grid-cols-3">
          {COLUMNS.map((col) => {
            const colTasks = filteredTasks.filter((t) => t.column === col.id);
            const colHeaderBg =
              col.headerTone === "violet"
                ? "var(--brt-violet)"
                : col.headerTone === "yellow"
                  ? "var(--brt-yellow)"
                  : "var(--brt-mint)";

            return (
              <div
                key={col.id}
                style={{ backgroundColor: "var(--brt-surface-alt)" }}
                className="brt-box flex flex-col overflow-hidden rounded-[6px]"
              >
                {/* Column Header */}
                <div
                  style={{ backgroundColor: colHeaderBg, color: "var(--brt-on-pop)" }}
                  className="flex items-center justify-between border-b-[2.5px] border-[var(--brt-border-ink)] px-4 py-3"
                >
                  <span
                    style={{ fontFamily: "var(--brt-font-mono)" }}
                    className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider"
                  >
                    {col.id === "shipped" ? (
                      <CheckCircle2 size={15} strokeWidth={2.5} />
                    ) : col.id === "building" ? (
                      <Flame size={15} strokeWidth={2.5} />
                    ) : (
                      <Rocket size={15} strokeWidth={2.5} />
                    )}
                    {isZh ? col.zh : col.en}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--brt-font-mono)",
                      borderColor: "var(--brt-on-pop)",
                      backgroundColor: "var(--brt-chip-paper)",
                      color: "var(--brt-on-pop)",
                    }}
                    className="rounded-[3px] border-2 px-2 py-0.5 text-xs font-extrabold"
                  >
                    {colTasks.length}
                  </span>
                </div>

                {/* Column Cards */}
                <div className="flex-1 space-y-3.5 p-3.5">
                  {colTasks.length === 0 ? (
                    <div className="rounded-[4px] border-2 border-dashed border-[var(--brt-border-ink)] p-6 text-center text-xs font-bold text-[var(--brt-ink-muted)]">
                      {isZh ? "暂无匹配卡片" : "NO CARDS HERE YET"}
                    </div>
                  ) : (
                    colTasks.map((task) => {
                      const prio = PRIORITY_META[task.priority];
                      return (
                        <BrtCard
                          key={task.id}
                          tone="surface"
                          shadow="sm"
                          className="space-y-3 p-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => cyclePriority(task.id)}
                              title={isZh ? "点击切换优先级" : "Click to cycle priority"}
                              className="cursor-pointer"
                            >
                              <BrtStickerTag tone={prio.tone}>
                                <Zap size={10} strokeWidth={2.8} />
                                {prio.label}
                              </BrtStickerTag>
                            </button>
                            <span
                              style={{ fontFamily: "var(--brt-font-mono)" }}
                              className="text-[11px] font-extrabold text-[var(--brt-ink-muted)]"
                            >
                              {task.id} · {task.points}pt
                            </span>
                          </div>

                          <h3 className="text-sm font-extrabold leading-snug">
                            {isZh ? task.titleZh : task.titleEn}
                          </h3>

                          <div className="flex items-center justify-between gap-2 border-t-2 border-[var(--brt-border-ink)] pt-2.5">
                            <span
                              style={{ fontFamily: "var(--brt-font-mono)" }}
                              className="rounded-[2px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-bg)] px-2 py-0.5 text-[10px] font-extrabold uppercase"
                            >
                              #{isZh ? task.tagZh : task.tagEn}
                            </span>

                            <div className="flex items-center gap-1.5">
                              {col.id !== "backlog" ? (
                                <BrtButton
                                  size="sm"
                                  shadowSize="sm"
                                  variant="paper"
                                  aria-label={isZh ? "移回上一列" : "Move left"}
                                  onClick={() => moveCard(task.id, -1)}
                                  className="h-7 px-2"
                                >
                                  <ArrowLeft size={13} strokeWidth={2.5} />
                                </BrtButton>
                              ) : null}
                              {col.id !== "shipped" ? (
                                <BrtButton
                                  size="sm"
                                  shadowSize="sm"
                                  variant={col.id === "building" ? "mint" : "yellow"}
                                  aria-label={isZh ? "推进下一列" : "Move right"}
                                  onClick={() => moveCard(task.id, 1)}
                                  className="h-7 px-2.5"
                                >
                                  <span className="text-[11px] font-extrabold">
                                    {col.id === "building"
                                      ? isZh
                                        ? "交付"
                                        : "SHIP"
                                      : isZh
                                        ? "开工"
                                        : "GO"}
                                  </span>
                                  <ArrowRight size={13} strokeWidth={2.5} />
                                </BrtButton>
                              ) : null}
                            </div>
                          </div>
                        </BrtCard>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
