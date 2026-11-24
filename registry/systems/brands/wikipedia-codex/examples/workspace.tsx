import {
  CheckCircle2,
  Columns2,
  Eye,
  FileDiff,
  Heart,
  RotateCcw,
  Rows3,
  Search,
  Undo2,
} from "lucide-react";
import * as React from "react";
import {
  OpenPediaMark,
  WkiButton,
  WkiByteDelta,
  WkiIcon,
  WkiNoticeBanner,
  WkiTextField,
} from "../primitives";

type PatrolFilter = "all" | "unpatrolled" | "minor" | "talk" | "verified";

interface DiffLine {
  kind: "context" | "del" | "add";
  lineNoOld?: number;
  lineNoNew?: number;
  prefix: string;
  highlight?: string;
  after?: string;
}

interface RevisionItem {
  id: string;
  oldId: number;
  newId: number;
  time: string;
  title: { zh: string; en: string };
  namespace: "article" | "talk";
  user: string;
  bytes: number;
  minor: boolean;
  patrolled: boolean;
  summary: { zh: string; en: string };
  diff: DiffLine[];
}

const INITIAL_REVISIONS: RevisionItem[] = [
  {
    id: "rev-1",
    oldId: 894209,
    newId: 894210,
    time: "14:28",
    title: { zh: "等角海图投影", en: "Conformal map projection" },
    namespace: "article",
    user: "CartoArchivist",
    bytes: 248,
    minor: false,
    patrolled: false,
    summary: {
      zh: "/* 数学性质 */ 补充高纬度比例尺因子 sec(φ) 公式与 1987 年 USGS 参考文献",
      en: "/* Properties */ Add high-latitude scale factor sec(φ) formula and 1987 USGS citation",
    },
    diff: [
      {
        kind: "context",
        lineNoOld: 14,
        lineNoNew: 14,
        prefix: "== 数学性质 / Properties ==",
      },
      {
        kind: "del",
        lineNoOld: 15,
        prefix: "局部比例尺在极地附近",
        highlight: "显著增大，但仍可近似估算",
        after: "。",
      },
      {
        kind: "add",
        lineNoNew: 15,
        prefix: "局部比例尺按 ",
        highlight: "<math>k = \\sec(\\varphi)</math> 随纬度递增<ref>Snyder (1987), p. 41</ref>",
        after: "，因此两极无法映射到有限平面。",
      },
      {
        kind: "context",
        lineNoOld: 16,
        lineNoNew: 16,
        prefix: "[[Category:地图投影]][[Category:测绘学]]",
      },
    ],
  },
  {
    id: "rev-2",
    oldId: 894198,
    newId: 894204,
    time: "14:11",
    title: { zh: "机械潮汐预测机", en: "Tide-predicting machine" },
    namespace: "article",
    user: "HarborChronicle",
    bytes: -64,
    minor: true,
    patrolled: false,
    summary: {
      zh: "清理重复的外部死链并修正 1873 年克尔文勋爵样机齿轮数量",
      en: "Remove broken duplicate external link and correct 1873 pulley harmonic count",
    },
    diff: [
      {
        kind: "context",
        lineNoOld: 42,
        lineNoNew: 42,
        prefix: "| designer = William Thomson (1873)",
      },
      {
        kind: "del",
        lineNoOld: 43,
        prefix: "| harmonics = ",
        highlight: "12 components (http://dead-archive.example)",
        after: "",
      },
      {
        kind: "add",
        lineNoNew: 43,
        prefix: "| harmonics = ",
        highlight: "10 tidal constituents",
        after: " {{cite book|year=1881}}",
      },
    ],
  },
  {
    id: "rev-3",
    oldId: 894180,
    newId: 894192,
    time: "13:47",
    title: { zh: "Talk:子午环天体测量仪", en: "Talk:Meridian transit circle" },
    namespace: "talk",
    user: "AstrometryBot",
    bytes: 412,
    minor: false,
    patrolled: false,
    summary: {
      zh: "提议合并“格林尼治子午环”小作品章节并统一赤纬误差单位",
      en: "Propose merging stub section and standardizing declination error units to arcseconds",
    },
    diff: [
      {
        kind: "context",
        lineNoOld: 8,
        lineNoNew: 8,
        prefix: "== 单位规范讨论 / Unit Proposal ==",
      },
      {
        kind: "del",
        lineNoOld: 9,
        prefix: ": 建议暂时保留原始角度分与秒混写。",
      },
      {
        kind: "add",
        lineNoNew: 9,
        prefix: ": 建议全文统一采用 ",
        highlight: "角秒（arcsec, ″）并在 Infobox 注明观测历元 J2000.0",
        after: "。~~~~",
      },
    ],
  },
  {
    id: "rev-4",
    oldId: 894152,
    newId: 894161,
    time: "12:55",
    title: { zh: "开放语料长期保存协议", en: "Open Corpus Archival Protocol" },
    namespace: "article",
    user: "DocSteward",
    bytes: 184,
    minor: false,
    patrolled: true,
    summary: {
      zh: "新增 2026 年 140 种语言校验和归档统计表",
      en: "Add 2026 checksummed archival table for 140 language lexicons",
    },
    diff: [
      {
        kind: "context",
        lineNoOld: 21,
        lineNoNew: 21,
        prefix: '{| class="wikitable"',
      },
      {
        kind: "del",
        lineNoOld: 22,
        prefix: "| 2024 || ",
        highlight: "92 languages",
        after: " || SHA-256",
      },
      {
        kind: "add",
        lineNoNew: 22,
        prefix: "| 2026 || ",
        highlight: "140 languages (verified mirror)",
        after: " || SHA-256 + WARC",
      },
    ],
  },
  {
    id: "rev-5",
    oldId: 894120,
    newId: 894129,
    time: "11:30",
    title: { zh: "活字印刷术", en: "Movable-type printing" },
    namespace: "article",
    user: "BookHistoryBot",
    bytes: 96,
    minor: true,
    patrolled: true,
    summary: {
      zh: "/* 早期发展 */ 补齐北宋庆历年间毕昇胶泥活字年份注释与《梦溪笔谈》卷次",
      en: "/* Early history */ Clarify Bi Sheng ceramic type era (c. 1040) and Dream Pool Essays citation",
    },
    diff: [
      {
        kind: "del",
        lineNoOld: 30,
        prefix: "| invention_date = ",
        highlight: "11th century (Song dynasty)",
        after: "",
      },
      {
        kind: "add",
        lineNoNew: 30,
        prefix: "| invention_date = ",
        highlight: "c. 1040 CE (Qingli era, Northern Song)",
        after: " <ref>Shen Kuo (1088), Vol. 18</ref>",
      },
    ],
  },
];

export default function CodexWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [revisions, setRevisions] = React.useState<RevisionItem[]>(INITIAL_REVISIONS);
  const [feedScope, setFeedScope] = React.useState<"recent" | "watchlist">("recent");
  const [filter, setFilter] = React.useState<PatrolFilter>("all");
  const [search, setSearch] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("rev-1");
  const [diffMode, setDiffMode] = React.useState<"split" | "inline">("split");
  const [patrollingId, setPatrollingId] = React.useState<string | null>(null);
  const [thankedIds, setThankedIds] = React.useState<Record<string, boolean>>({});
  const [actionBanner, setActionBanner] = React.useState<{
    tone: "success" | "warning";
    text: string;
  } | null>(null);

  const filtered = revisions.filter((rev) => {
    if (filter === "unpatrolled" && rev.patrolled) return false;
    if (filter === "minor" && !rev.minor) return false;
    if (filter === "talk" && rev.namespace !== "talk") return false;
    if (filter === "verified" && !rev.patrolled) return false;

    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      rev.title.zh.toLowerCase().includes(q) ||
      rev.title.en.toLowerCase().includes(q) ||
      rev.user.toLowerCase().includes(q) ||
      rev.summary.zh.toLowerCase().includes(q) ||
      rev.summary.en.toLowerCase().includes(q)
    );
  });

  const activeRev = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;
  const unpatrolledCount = revisions.filter((r) => !r.patrolled).length;

  const handleMarkPatrolled = (id: string) => {
    setPatrollingId(id);
    window.setTimeout(() => {
      setRevisions((prev) =>
        prev.map((item) => (item.id === id ? { ...item, patrolled: true } : item))
      );
      setPatrollingId(null);
      setActionBanner({
        tone: "success",
        text: isZh
          ? "已将该修订标记为“已巡查”，巡查日志已同步更新。"
          : "Revision marked as patrolled and logged to the patrol stream.",
      });
    }, 450);
  };

  const handleUndoRevision = (rev: RevisionItem) => {
    setRevisions((prev) =>
      prev.map((item) => (item.id === rev.id ? { ...item, patrolled: false } : item))
    );
    setActionBanner({
      tone: "warning",
      text: isZh
        ? `已生成回退草案：撤销 ${rev.user} 的版本 #${rev.newId} 并恢复至 #${rev.oldId}（等待发布确认）。`
        : `Undo draft prepared: reverting ${rev.user}'s revision #${rev.newId} back to #${rev.oldId} (awaiting publish).`,
    });
  };

  const handleResetFilters = () => {
    setFilter("all");
    setSearch("");
    setSelectedId(revisions[0]?.id ?? "rev-1");
  };

  const filterChips: { id: PatrolFilter; label: string; count: number }[] = [
    { id: "all", label: isZh ? "全部更改" : "All", count: revisions.length },
    {
      id: "unpatrolled",
      label: isZh ? "未巡查 (!)" : "Unpatrolled",
      count: revisions.filter((r) => !r.patrolled).length,
    },
    {
      id: "minor",
      label: isZh ? "小编辑 (m)" : "Minor",
      count: revisions.filter((r) => r.minor).length,
    },
    {
      id: "talk",
      label: isZh ? "讨论页 (Talk)" : "Talk",
      count: revisions.filter((r) => r.namespace === "talk").length,
    },
    {
      id: "verified",
      label: isZh ? "已核验" : "Verified",
      count: revisions.filter((r) => r.patrolled).length,
    },
  ];

  const deletedLines = activeRev ? activeRev.diff.filter((l) => l.kind !== "add") : [];
  const addedLines = activeRev ? activeRev.diff.filter((l) => l.kind !== "del") : [];

  return (
    <div
      style={{
        backgroundColor: "var(--wki-bg-canvas)",
        color: "var(--wki-ink)",
        fontFamily: "var(--wki-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      {/* Top Navigation Masthead */}
      <div className="mb-5 border-b border-[var(--wki-border)] pb-3">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <OpenPediaMark className="h-7 w-7" />
            <span
              style={{ fontFamily: "var(--wki-font-serif)" }}
              className="text-base font-semibold text-[var(--wki-ink-emphasized)]"
            >
              {isZh ? "开放百科" : "OPENPEDIA"}
            </span>
          </div>
          <nav
            aria-label={isZh ? "工作台视图切换" : "Workbench scope"}
            className="flex items-center gap-1 text-xs"
          >
            <button
              type="button"
              onClick={() => setFeedScope("recent")}
              className={`wki-control-transition cursor-pointer border-b-2 px-2.5 py-1 font-semibold ${
                feedScope === "recent"
                  ? "border-[var(--wki-progressive)] text-[var(--wki-progressive)]"
                  : "border-transparent text-[var(--wki-ink-subtle)] hover:text-[var(--wki-ink)]"
              }`}
            >
              {isZh ? "近期更改" : "Recent changes"}
            </button>
            <button
              type="button"
              onClick={() => setFeedScope("watchlist")}
              className={`wki-control-transition cursor-pointer border-b-2 px-2.5 py-1 font-semibold ${
                feedScope === "watchlist"
                  ? "border-[var(--wki-progressive)] text-[var(--wki-progressive)]"
                  : "border-transparent text-[var(--wki-ink-subtle)] hover:text-[var(--wki-ink)]"
              }`}
            >
              {isZh ? "我的监视列表" : "My watchlist"}
            </button>
          </nav>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-5">
        {/* Header Bar */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="min-w-0">
                <div
                  style={{ fontFamily: "var(--wki-font-mono)" }}
                  className="text-[11px] font-medium text-[var(--wki-ink-subtle)]"
                >
                  {feedScope === "recent" ? "Special:RecentChanges" : "Special:Watchlist"} ·
                  OpenPedia
                </div>
                <h1 className="wki-heading-ruled text-2xl font-normal sm:text-[26px]">
                  {feedScope === "recent"
                    ? isZh
                      ? "近期更改与修订差异巡查台"
                      : "Recent Changes & Revision Diff Workbench"
                    : isZh
                      ? "个人监视列表与修订比对"
                      : "Personal Watchlist & Revision Diffs"}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ borderRadius: "var(--wki-radius-base)" }}
                className="wki-tabular inline-flex items-center gap-1.5 border border-[var(--wki-warning-border)] bg-[var(--wki-warning-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--wki-warning-ink)]"
              >
                <WkiIcon icon={Eye} size="xs" />
                <span>
                  {isZh ? `待巡查：${unpatrolledCount} 条` : `Pending patrol: ${unpatrolledCount}`}
                </span>
              </span>
              <WkiButton
                variant="normal"
                size="sm"
                onClick={() => setDiffMode((m) => (m === "split" ? "inline" : "split"))}
              >
                <WkiIcon icon={diffMode === "split" ? Rows3 : Columns2} size="xs" />
                <span>
                  {diffMode === "split"
                    ? isZh
                      ? "切至行内对比"
                      : "Inline diff"
                    : isZh
                      ? "切至并排对比"
                      : "Side-by-side"}
                </span>
              </WkiButton>
            </div>
          </div>

          {actionBanner ? (
            <WkiNoticeBanner
              tone={actionBanner.tone}
              onDismiss={() => setActionBanner(null)}
              dismissLabel={isZh ? "关闭通知" : "Dismiss"}
            >
              {actionBanner.text}
            </WkiNoticeBanner>
          ) : null}
        </header>

        {/* Filter & Search Toolbar */}
        <section
          style={{ borderRadius: "var(--wki-radius-base)" }}
          className="space-y-3 border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] p-3.5 sm:p-4"
        >
          <div className="grid gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <WkiTextField
                id="wki-watchlist-search"
                label={
                  isZh ? "筛选条目、编者或编辑摘要" : "Filter by title, contributor, or summary"
                }
                leadingIcon={Search}
                placeholder={
                  isZh
                    ? "输入词条标题、用户名或编辑摘要…"
                    : "Search article title, contributor, or summary…"
                }
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 md:col-span-7 md:justify-end">
              {filterChips.map((chip) => {
                const active = filter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setFilter(chip.id)}
                    style={{ borderRadius: "var(--wki-radius-base)" }}
                    className={[
                      "wki-control-transition wki-tabular inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1.5 text-xs font-semibold",
                      "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                      active
                        ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive)] text-[var(--wki-ink-on-progressive)]"
                        : "border-[var(--wki-border-interactive)] bg-[var(--wki-bg)] text-[var(--wki-ink)] hover:bg-[var(--wki-bg-hover)]",
                    ].join(" ")}
                  >
                    <span>{chip.label}</span>
                    <span className="opacity-80">({chip.count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Queue + Diff Workbench or Genuine Empty-State Recovery */}
        {filtered.length === 0 ? (
          <section
            style={{ borderRadius: "var(--wki-radius-base)" }}
            className="space-y-4 border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] px-6 py-10 text-center"
          >
            <div className="mx-auto inline-flex h-10 w-10 items-center justify-center border border-[var(--wki-border-divider)] bg-[var(--wki-bg)] text-[var(--wki-ink-subtle)]">
              <WkiIcon icon={FileDiff} size="lg" />
            </div>
            <div className="mx-auto max-w-md space-y-1.5">
              <h2
                style={{ fontFamily: "var(--wki-font-serif)" }}
                className="text-xl font-normal text-[var(--wki-ink-emphasized)]"
              >
                {isZh
                  ? "当前筛选条件下没有匹配的修订"
                  : "No recent changes match your active filters"}
              </h2>
              <p className="text-[13px] text-[var(--wki-ink-subtle)]">
                {isZh
                  ? `未能找到同时满足筛选“${filter}”与关键词“${search || "无"}”的监视列表记录。请重置筛选条件以继续巡查队列。`
                  : `No watchlist entries match filter "${filter}" with query "${search || "none"}". Reset filters to restore the full patrol queue.`}
              </p>
            </div>
            <div className="flex justify-center">
              <WkiButton variant="progressive" onClick={handleResetFilters}>
                <WkiIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置全部筛选条件" : "Reset all filters"}</span>
              </WkiButton>
            </div>
          </section>
        ) : (
          <div className="grid gap-5 lg:grid-cols-12">
            {/* LEFT: Recent Changes Patrol List */}
            <section
              style={{ borderRadius: "var(--wki-radius-base)" }}
              className="min-w-0 overflow-hidden border border-[var(--wki-border-divider)] bg-[var(--wki-bg)] lg:col-span-5"
            >
              <div className="flex items-center justify-between border-b border-[var(--wki-border)] bg-[var(--wki-bg-subtle)] px-3.5 py-2 text-xs font-semibold text-[var(--wki-ink-subtle)]">
                <span>{isZh ? "近期更改队列" : "Recent Changes Queue"}</span>
                <span className="wki-tabular">
                  {filtered.length} / {revisions.length}
                </span>
              </div>

              <ul className="divide-y divide-[var(--wki-border)]">
                {filtered.map((rev) => {
                  const isSelected = activeRev?.id === rev.id;
                  return (
                    <li key={rev.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(rev.id)}
                        className={[
                          "wki-control-transition block w-full cursor-pointer px-3.5 py-3 text-left",
                          "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                          isSelected
                            ? "border-l-[3px] border-l-[var(--wki-progressive)] bg-[var(--wki-progressive-subtle)]"
                            : "border-l-[3px] border-l-transparent hover:bg-[var(--wki-bg-subtle)]",
                        ].join(" ")}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <div className="flex min-w-0 items-center gap-1.5">
                            {!rev.patrolled ? (
                              <span
                                title={isZh ? "未巡查" : "Unpatrolled"}
                                className="inline-flex h-4 w-4 shrink-0 items-center justify-center border border-[var(--wki-destructive)] text-[10px] font-bold text-[var(--wki-destructive)]"
                              >
                                !
                              </span>
                            ) : (
                              <span
                                title={isZh ? "已核验" : "Verified"}
                                className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-[var(--wki-success)]"
                              >
                                <WkiIcon icon={CheckCircle2} size="xs" />
                              </span>
                            )}
                            {rev.minor ? (
                              <span
                                title={isZh ? "小编辑" : "Minor edit"}
                                className="border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] px-1 text-[10px] font-bold text-[var(--wki-ink-subtle)]"
                              >
                                m
                              </span>
                            ) : null}
                            <span className="truncate text-[13px] font-semibold text-[var(--wki-progressive)]">
                              {isZh ? rev.title.zh : rev.title.en}
                            </span>
                          </div>
                          <span
                            style={{ fontFamily: "var(--wki-font-mono)" }}
                            className="wki-tabular text-[11px] text-[var(--wki-ink-muted)]"
                          >
                            {rev.time}
                          </span>
                        </div>

                        <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                          <WkiByteDelta bytes={rev.bytes} />
                          <span className="font-medium text-[var(--wki-ink)]">{rev.user}</span>
                          {rev.namespace === "talk" ? (
                            <span className="border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] px-1.5 py-0.5 text-[10px] text-[var(--wki-ink-subtle)]">
                              Talk
                            </span>
                          ) : null}
                        </div>

                        <p className="mt-1 line-clamp-2 text-xs text-[var(--wki-ink-subtle)] italic">
                          {isZh ? rev.summary.zh : rev.summary.en}
                        </p>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* RIGHT: Wikitext Revision Diff Viewer */}
            {activeRev ? (
              <section
                style={{ borderRadius: "var(--wki-radius-base)" }}
                className="min-w-0 space-y-4 border border-[var(--wki-border-divider)] bg-[var(--wki-bg)] p-4 sm:p-5 lg:col-span-7"
              >
                <div className="space-y-2 border-b border-[var(--wki-border)] pb-3.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h2
                        style={{ fontFamily: "var(--wki-font-serif)" }}
                        className="text-xl font-normal text-[var(--wki-ink-emphasized)]"
                      >
                        {isZh ? activeRev.title.zh : activeRev.title.en}
                      </h2>
                      <div
                        style={{ fontFamily: "var(--wki-font-mono)" }}
                        className="wki-tabular mt-0.5 flex flex-wrap items-center gap-2 text-xs text-[var(--wki-ink-subtle)]"
                      >
                        <span>
                          oldid={activeRev.oldId} → {activeRev.newId}
                        </span>
                        <span>·</span>
                        <span>{activeRev.user}</span>
                        <WkiByteDelta bytes={activeRev.bytes} />
                      </div>
                    </div>

                    <span
                      style={{ borderRadius: "var(--wki-radius-base)" }}
                      className={[
                        "border px-2 py-0.5 text-xs font-semibold",
                        activeRev.patrolled
                          ? "border-[var(--wki-success-border)] bg-[var(--wki-success-bg)] text-[var(--wki-success-ink)]"
                          : "border-[var(--wki-warning-border)] bg-[var(--wki-warning-bg)] text-[var(--wki-warning-ink)]",
                      ].join(" ")}
                    >
                      {activeRev.patrolled
                        ? isZh
                          ? "已巡查核验"
                          : "Patrolled"
                        : isZh
                          ? "待巡查修订"
                          : "Unpatrolled"}
                    </span>
                  </div>

                  <p className="text-xs text-[var(--wki-ink-subtle)]">
                    <strong className="font-semibold text-[var(--wki-ink)]">
                      {isZh ? "编辑摘要：" : "Edit summary: "}
                    </strong>
                    {isZh ? activeRev.summary.zh : activeRev.summary.en}
                  </p>
                </div>

                {/* Diff Viewer Body */}
                {diffMode === "split" ? (
                  <div className="grid gap-3 md:grid-cols-2">
                    {/* Old revision column */}
                    <div className="min-w-0 space-y-1.5">
                      <div className="border-b border-[var(--wki-border)] pb-1 text-xs font-semibold text-[var(--wki-ink-subtle)]">
                        {isZh
                          ? `旧版本 #${activeRev.oldId}（删除 −）`
                          : `Revision #${activeRev.oldId} (Removed −)`}
                      </div>
                      <div
                        style={{ fontFamily: "var(--wki-font-mono)" }}
                        className="space-y-1.5 overflow-x-auto text-xs leading-relaxed"
                      >
                        {deletedLines.map((line, idx) => (
                          <div
                            key={`old-${idx}`}
                            className={`px-2.5 py-1.5 ${
                              line.kind === "del"
                                ? "wki-diff-del text-[var(--wki-ink)]"
                                : "border-l-[3px] border-l-transparent bg-[var(--wki-bg-subtle)] text-[var(--wki-ink-subtle)]"
                            }`}
                          >
                            <span className="wki-tabular mr-2 text-[10px] select-none text-[var(--wki-ink-muted)]">
                              L{line.lineNoOld ?? "—"}
                            </span>
                            <span className="mr-1.5 font-bold select-none text-[var(--wki-diff-del-ink)]">
                              {line.kind === "del" ? "−" : " "}
                            </span>
                            <span className="break-words">
                              {line.prefix}
                              {line.highlight ? (
                                <mark className="wki-diff-del-mark text-[var(--wki-ink)]">
                                  {line.highlight}
                                </mark>
                              ) : null}
                              {line.after ?? ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* New revision column */}
                    <div className="min-w-0 space-y-1.5">
                      <div className="border-b border-[var(--wki-border)] pb-1 text-xs font-semibold text-[var(--wki-ink-subtle)]">
                        {isZh
                          ? `新版本 #${activeRev.newId}（新增 +）`
                          : `Revision #${activeRev.newId} (Added +)`}
                      </div>
                      <div
                        style={{ fontFamily: "var(--wki-font-mono)" }}
                        className="space-y-1.5 overflow-x-auto text-xs leading-relaxed"
                      >
                        {addedLines.map((line, idx) => (
                          <div
                            key={`new-${idx}`}
                            className={`px-2.5 py-1.5 ${
                              line.kind === "add"
                                ? "wki-diff-add text-[var(--wki-ink)]"
                                : "border-l-[3px] border-l-transparent bg-[var(--wki-bg-subtle)] text-[var(--wki-ink-subtle)]"
                            }`}
                          >
                            <span className="wki-tabular mr-2 text-[10px] select-none text-[var(--wki-ink-muted)]">
                              L{line.lineNoNew ?? "—"}
                            </span>
                            <span className="mr-1.5 font-bold select-none text-[var(--wki-diff-add-ink)]">
                              {line.kind === "add" ? "+" : " "}
                            </span>
                            <span className="break-words">
                              {line.prefix}
                              {line.highlight ? (
                                <mark className="wki-diff-add-mark text-[var(--wki-ink)]">
                                  {line.highlight}
                                </mark>
                              ) : null}
                              {line.after ?? ""}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div
                    style={{ fontFamily: "var(--wki-font-mono)" }}
                    className="space-y-1.5 overflow-x-auto text-xs leading-relaxed"
                  >
                    {activeRev.diff.map((line, idx) => (
                      <div
                        key={`inline-${idx}`}
                        className={`px-2.5 py-1.5 ${
                          line.kind === "del"
                            ? "wki-diff-del text-[var(--wki-ink)]"
                            : line.kind === "add"
                              ? "wki-diff-add text-[var(--wki-ink)]"
                              : "border-l-[3px] border-l-transparent bg-[var(--wki-bg-subtle)] text-[var(--wki-ink-subtle)]"
                        }`}
                      >
                        <span
                          className={`mr-2 inline-block w-3 font-bold select-none ${
                            line.kind === "del"
                              ? "text-[var(--wki-diff-del-ink)]"
                              : line.kind === "add"
                                ? "text-[var(--wki-diff-add-ink)]"
                                : "text-[var(--wki-ink-muted)]"
                          }`}
                        >
                          {line.kind === "del" ? "−" : line.kind === "add" ? "+" : " "}
                        </span>
                        <span className="break-words">
                          {line.prefix}
                          {line.highlight ? (
                            <mark
                              className={
                                line.kind === "del"
                                  ? "wki-diff-del-mark text-[var(--wki-ink)]"
                                  : "wki-diff-add-mark text-[var(--wki-ink)]"
                              }
                            >
                              {line.highlight}
                            </mark>
                          ) : null}
                          {line.after ?? ""}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Patrol / Undo / Thank Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--wki-border)] pt-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <WkiButton
                      variant="progressive"
                      disabled={activeRev.patrolled}
                      loading={patrollingId === activeRev.id}
                      onClick={() => handleMarkPatrolled(activeRev.id)}
                    >
                      <WkiIcon icon={CheckCircle2} size="xs" />
                      <span>
                        {activeRev.patrolled
                          ? isZh
                            ? "已标记巡查"
                            : "Marked patrolled"
                          : isZh
                            ? "标记为已巡查"
                            : "Mark as patrolled"}
                      </span>
                    </WkiButton>

                    <WkiButton variant="destructive" onClick={() => handleUndoRevision(activeRev)}>
                      <WkiIcon icon={Undo2} size="xs" />
                      <span>{isZh ? "撤销此修订" : "Undo revision"}</span>
                    </WkiButton>
                  </div>

                  <WkiButton
                    variant="normal"
                    size="sm"
                    onClick={() =>
                      setThankedIds((prev) => ({
                        ...prev,
                        [activeRev.id]: !prev[activeRev.id],
                      }))
                    }
                  >
                    <WkiIcon icon={Heart} size="xs" />
                    <span>
                      {thankedIds[activeRev.id]
                        ? isZh
                          ? "已发送感谢"
                          : "Thanked"
                        : isZh
                          ? "感谢编者"
                          : "Thank"}
                    </span>
                  </WkiButton>
                </div>
              </section>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
