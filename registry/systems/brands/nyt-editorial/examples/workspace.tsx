import {
  CheckCircle2,
  Clock,
  FileText,
  Filter,
  Lock,
  Radio,
  RotateCcw,
  Search,
  Unlock,
} from "lucide-react";
import * as React from "react";
import {
  ChronicleMasthead,
  NytAlert,
  NytBadge,
  NytButton,
  NytDeskTabs,
  NytDoubleRule,
  NytIcon,
  NytInput,
  NytSectionHeader,
  type NytBadgeTone,
} from "../primitives";

type CopyDesk = "all" | "politics" | "metro" | "data" | "opinion";
type StoryStatus = "all" | "breaking" | "filing" | "copy-edit" | "locked";

interface StoryBudgetRow {
  id: string;
  slug: string;
  desk: Exclude<CopyDesk, "all">;
  status: Exclude<StoryStatus, "all">;
  headline: { zh: string; en: string };
  reporter: { zh: string; en: string };
  words: number;
  slot: string;
  updatedAt: string;
  editorNote: { zh: string; en: string };
}

const INITIAL_BUDGET: StoryBudgetRow[] = [
  {
    id: "st-101",
    slug: "A1-GOV-COUNT",
    desk: "politics",
    status: "breaking",
    headline: {
      zh: "州长选战终盘清点：郊区邮寄票缩小乡县领先优势",
      en: "Governor Race Final Count: Suburban Mail-In Tallies Narrow Rural Lead",
    },
    reporter: { zh: "克莱尔·温斯顿", en: "Claire Winston" },
    words: 1420,
    slot: "A1 · Lead",
    updatedAt: "21:44",
    editorNote: {
      zh: "等待北区港市 22:00 批次更新后锁定次日早版导语，数据新闻台图表已核对。",
      en: "Holding front-page lede for 10 p.m. northern port batch; Data Desk graphic verified.",
    },
  },
  {
    id: "st-102",
    slug: "A1-HARBOR-RAIL",
    desk: "metro",
    status: "locked",
    headline: {
      zh: "跨港海底轨交扩容改采夜间平行盾构，通勤运力拟增四成",
      en: "Harbor Rail Expansion Adopts Overnight Parallel Boring for 40% Peak Gain",
    },
    reporter: { zh: "林致远 / 海伦·帕克", en: "Marcus Lin / Helen Park" },
    words: 1180,
    slot: "A1 · Col 2",
    updatedAt: "21:18",
    editorNote: {
      zh: "三审及事实核查通过，交通局地质附件与预算明细已全部校对完毕。",
      en: "Copy edit and fact check cleared; transit geology brief and bond totals verified.",
    },
  },
  {
    id: "st-103",
    slug: "DATA-SUBURB-RENT",
    desk: "data",
    status: "copy-edit",
    headline: {
      zh: "1,400 个选区票箱复盘：住房可负担性重塑郊区摇摆带",
      en: "Inside 1,400 Precincts: Housing Costs Realign the Suburban Swing Belt",
    },
    reporter: { zh: "周明轩 / 大卫·科恩", en: "Mingxuan Zhou / David Cohen" },
    words: 1650,
    slot: "A4 · Data",
    updatedAt: "21:05",
    editorNote: {
      zh: "核对 2022 基线样本口径，确认各选区邮寄票统计口径与脚注来源。",
      en: "Confirming 2022 turnout baseline cohort, mail-in tally methodology, and source footnotes.",
    },
  },
  {
    id: "st-104",
    slug: "POL-CLIMATE-POOL",
    desk: "politics",
    status: "filing",
    headline: {
      zh: "中西部六州联手设立跨流域气候再保险池",
      en: "Six Midwest States Launch Joint Watershed Climate Reinsurance Pool",
    },
    reporter: { zh: "萨拉·梅森", en: "Sarah Mason" },
    words: 940,
    slot: "A6 · Nat",
    updatedAt: "20:52",
    editorNote: {
      zh: "待补充伊利诺伊州财政厅长晚间简短回应，其余段落已进版面。",
      en: "Awaiting brief comment from state treasurer; remaining copy set in layout.",
    },
  },
  {
    id: "st-105",
    slug: "OP-NIGHT-LIBRARY",
    desk: "opinion",
    status: "locked",
    headline: {
      zh: "延长社区图书馆夜间开放，为何是最划算的公共基建投资",
      en: "Why Keeping Neighborhood Libraries Open Past Dusk Is Smart Civic Policy",
    },
    reporter: { zh: "娜奥米·阿尔瓦雷斯", en: "Naomi Alvarez" },
    words: 880,
    slot: "A19 · Op",
    updatedAt: "19:30",
    editorNote: {
      zh: "斜体客座专栏样式已定版，配图版权与作者简介复核完成。",
      en: "Italic guest essay locked for print; contributor bio and caption cleared.",
    },
  },
];

const STATUS_META: Record<
  Exclude<StoryStatus, "all">,
  { tone: NytBadgeTone; zh: string; en: string; dot?: boolean }
> = {
  breaking: { tone: "live", zh: "突发连线", en: "BREAKING", dot: true },
  filing: { tone: "slate", zh: "采写中", en: "FILING" },
  "copy-edit": { tone: "tossup", zh: "审校中", en: "COPY EDIT" },
  locked: { tone: "verified", zh: "已定版", en: "LOCKED" },
};

export default function NytEditorialWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [stories, setStories] = React.useState<StoryBudgetRow[]>(INITIAL_BUDGET);
  const [desk, setDesk] = React.useState<CopyDesk>("all");
  const [statusFilter, setStatusFilter] = React.useState<StoryStatus>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("st-101");

  const filtered = stories.filter((item) => {
    if (desk !== "all" && item.desk !== desk) return false;
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${item.slug} ${item.headline.zh} ${item.headline.en} ${item.reporter.zh} ${item.reporter.en}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const activeStory = stories.find((item) => item.id === selectedId) ?? filtered[0] ?? stories[0];

  const lockedCount = stories.filter((s) => s.status === "locked").length;
  const totalWords = filtered.reduce((acc, s) => acc + s.words, 0);

  const toggleLock = (id: string) => {
    setStories((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        return {
          ...row,
          status: row.status === "locked" ? "copy-edit" : "locked",
        };
      })
    );
  };

  const resetFilters = () => {
    setDesk("all");
    setStatusFilter("all");
    setQuery("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nyt-bg)",
        color: "var(--nyt-ink)",
        fontFamily: "var(--nyt-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Compact Newsroom Header */}
        <header
          style={{ borderBottomColor: "var(--nyt-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <ChronicleMasthead compact />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ color: "var(--nyt-primary-ink)" }}
                  className="text-[11px] font-bold tracking-[0.09em] uppercase"
                >
                  {isZh ? "编辑部实时发稿与定版台" : "NEWSROOM LIVE COPY DESK"}
                </span>
                <NytBadge tone="live" dot>
                  {isZh ? "晚版截稿倒计时 42m" : "LATE EDITION · 42M TO LOCK"}
                </NytBadge>
              </div>
              <h1 className="nyt-headline text-[21px] font-bold sm:text-[26px]">
                {isZh ? "头版稿件预算与多栏审校台账" : "A1 Story Budget & Copy-Edit Ledger"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              style={{
                backgroundColor: "var(--nyt-surface)",
                borderColor: "var(--nyt-border)",
              }}
              className="flex items-center gap-4 border px-3 py-1.5"
            >
              <div>
                <div
                  style={{ color: "var(--nyt-ink-muted)" }}
                  className="text-[10px] font-bold uppercase"
                >
                  {isZh ? "已定版" : "LOCKED"}
                </div>
                <div
                  style={{ fontFamily: "var(--nyt-font-mono)" }}
                  className="nyt-tabular text-[14px] font-bold"
                >
                  {lockedCount}/{stories.length}
                </div>
              </div>
              <div style={{ borderLeftColor: "var(--nyt-border)" }} className="border-l pl-4">
                <div
                  style={{ color: "var(--nyt-ink-muted)" }}
                  className="text-[10px] font-bold uppercase"
                >
                  {isZh ? "当前字数" : "VISIBLE WORDS"}
                </div>
                <div
                  style={{ fontFamily: "var(--nyt-font-mono)" }}
                  className="nyt-tabular text-[14px] font-bold"
                >
                  {totalWords.toLocaleString()}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Desk Tabs + Status Chips + Live Search */}
        <div className="space-y-3">
          <NytDeskTabs
            ariaLabel={isZh ? "编辑部版块筛选" : "Newsroom desk filter"}
            value={desk}
            onChange={setDesk}
            tabs={[
              { id: "all", label: isZh ? "全部版块" : "All Desks", count: stories.length },
              {
                id: "politics",
                label: isZh ? "政治台" : "Politics",
                count: stories.filter((s) => s.desk === "politics").length,
              },
              {
                id: "metro",
                label: isZh ? "大都会" : "Metro",
                count: stories.filter((s) => s.desk === "metro").length,
              },
              {
                id: "data",
                label: isZh ? "数据新闻台" : "Data Desk",
                count: stories.filter((s) => s.desk === "data").length,
              },
              {
                id: "opinion",
                label: isZh ? "评论部" : "Opinion",
                count: stories.filter((s) => s.desk === "opinion").length,
              },
            ]}
          />

          <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <NytInput
                id="nyt-desk-search"
                type="search"
                label={isZh ? "检索稿件编号、标题或记者" : "Search Slug, Headline, or Reporter"}
                value={query}
                onChange={setQuery}
                placeholder={isZh ? "输入 A1、选区、林致远..." : "Try A1, Precincts, Winston..."}
                leftIcon={<NytIcon icon={Search} size="sm" />}
              />
            </div>

            <div className="flex min-w-0 flex-wrap items-center gap-1.5 md:col-span-7 md:justify-end">
              <span
                style={{ color: "var(--nyt-ink-muted)" }}
                className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold"
              >
                <NytIcon icon={Filter} size="xs" />
                {isZh ? "状态：" : "Status:"}
              </span>
              {(
                [
                  { id: "all", zh: "全部", en: "All" },
                  { id: "breaking", zh: "突发", en: "Breaking" },
                  { id: "filing", zh: "采写", en: "Filing" },
                  { id: "copy-edit", zh: "审校", en: "Copy Edit" },
                  { id: "locked", zh: "已定版", en: "Locked" },
                ] as const
              ).map((st) => (
                <NytButton
                  key={st.id}
                  variant={statusFilter === st.id ? "ink" : "default"}
                  size="sm"
                  onClick={() => setStatusFilter(st.id)}
                >
                  {isZh ? st.zh : st.en}
                </NytButton>
              ))}
            </div>
          </div>
        </div>

        {/* Vertical-Hairline Split: 8-Col Ledger Table + 4-Col Copy Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            style={{ borderColor: "var(--nyt-rule-column)" }}
            className="min-w-0 lg:col-span-8 lg:border-r lg:pr-6"
          >
            {filtered.length > 0 ? (
              <div style={{ borderColor: "var(--nyt-border)" }} className="overflow-x-auto border">
                <table className="w-full min-w-[580px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--nyt-surface-elevated)",
                        borderBottomColor: "var(--nyt-border)",
                        color: "var(--nyt-ink-muted)",
                      }}
                      className="border-b text-[11px] font-bold tracking-[0.06em] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "版位 / 稿号" : "Slot / Slug"}</th>
                      <th className="px-3 py-2.5">{isZh ? "标题与记者" : "Headline & Reporter"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "Status"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "字数" : "Words"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "定版" : "Lock"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => {
                      const isSelected = activeStory?.id === row.id;
                      const st = STATUS_META[row.status];
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          style={{
                            backgroundColor: isSelected ? "var(--nyt-surface)" : "var(--nyt-bg)",
                            borderBottomColor: "var(--nyt-border)",
                          }}
                          className="nyt-ctrl cursor-pointer border-b last:border-b-0"
                        >
                          <td className="px-3 py-3 align-top">
                            <div
                              style={{
                                fontFamily: "var(--nyt-font-mono)",
                                color: "var(--nyt-primary-ink)",
                              }}
                              className="nyt-tabular text-[11px] font-bold"
                            >
                              {row.slot}
                            </div>
                            <div
                              style={{
                                fontFamily: "var(--nyt-font-mono)",
                                color: "var(--nyt-ink-muted)",
                              }}
                              className="nyt-tabular mt-0.5 text-[10.5px]"
                            >
                              {row.slug}
                            </div>
                          </td>
                          <td className="px-3 py-3 align-top">
                            <div
                              style={{
                                fontFamily: "var(--nyt-font-serif)",
                                color: "var(--nyt-ink)",
                              }}
                              className="text-[14.5px] leading-snug font-bold"
                            >
                              {isZh ? row.headline.zh : row.headline.en}
                            </div>
                            <div
                              style={{ color: "var(--nyt-ink-muted)" }}
                              className="mt-1 text-[11.5px]"
                            >
                              {isZh ? row.reporter.zh : row.reporter.en} ·{" "}
                              <span
                                style={{ fontFamily: "var(--nyt-font-mono)" }}
                                className="nyt-tabular"
                              >
                                {row.updatedAt}
                              </span>
                            </div>
                          </td>
                          <td className="px-3 py-3 align-top whitespace-nowrap">
                            <NytBadge tone={st.tone} dot={st.dot}>
                              {isZh ? st.zh : st.en}
                            </NytBadge>
                          </td>
                          <td
                            style={{ fontFamily: "var(--nyt-font-mono)" }}
                            className="nyt-tabular px-3 py-3 text-right align-top text-[12px] font-semibold"
                          >
                            {row.words.toLocaleString()}
                          </td>
                          <td className="px-3 py-3 text-right align-top">
                            <NytButton
                              variant={row.status === "locked" ? "primary" : "default"}
                              size="sm"
                              leftIcon={
                                <NytIcon icon={row.status === "locked" ? Lock : Unlock} size="xs" />
                              }
                              onClick={() => toggleLock(row.id)}
                            >
                              {row.status === "locked"
                                ? isZh
                                  ? "已锁"
                                  : "Locked"
                                : isZh
                                  ? "锁版"
                                  : "Lock"}
                            </NytButton>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "var(--nyt-surface)",
                  borderColor: "var(--nyt-border)",
                }}
                className="space-y-3 border p-6 text-center"
              >
                <div className="nyt-headline text-[18px] font-bold">
                  {isZh ? "没有匹配的排期稿件" : "No Dispatches Match Current Desk Filters"}
                </div>
                <p style={{ color: "var(--nyt-ink-muted)" }} className="text-[13px]">
                  {isZh
                    ? "请放宽状态筛选或清空关键词检索，恢复完整晚版排期清单。"
                    : "Clear search terms or broaden status filters to restore the full late-edition story budget."}
                </p>
                <NytButton
                  variant="primary"
                  size="sm"
                  leftIcon={<NytIcon icon={RotateCcw} size="xs" />}
                  onClick={resetFilters}
                >
                  {isZh ? "重置编辑部筛选" : "Reset Desk Filters"}
                </NytButton>
              </div>
            )}
          </div>

          {/* Right 4 Columns: Copy Desk Story Inspector */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            <NytSectionHeader
              withDoubleRule={false}
              kicker={isZh ? "校对检视面板" : "COPY DESK INSPECTOR"}
              title={activeStory.slug}
            />

            <div
              style={{
                backgroundColor: "var(--nyt-surface)",
                borderColor: "var(--nyt-border)",
              }}
              className="nyt-panel-in space-y-3.5 border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <NytBadge
                  tone={STATUS_META[activeStory.status].tone}
                  dot={STATUS_META[activeStory.status].dot}
                >
                  {isZh ? STATUS_META[activeStory.status].zh : STATUS_META[activeStory.status].en}
                </NytBadge>
                <span
                  style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
                  className="nyt-tabular flex items-center gap-1 text-[11px]"
                >
                  <NytIcon icon={Clock} size="xs" />
                  {activeStory.updatedAt}
                </span>
              </div>

              <h3 className="nyt-headline text-[19px] font-bold">
                {isZh ? activeStory.headline.zh : activeStory.headline.en}
              </h3>

              <div
                style={{
                  borderTopColor: "var(--nyt-border)",
                  borderBottomColor: "var(--nyt-border)",
                }}
                className="grid grid-cols-2 gap-2 border-y py-2.5 text-[12px]"
              >
                <div>
                  <div
                    style={{ color: "var(--nyt-ink-muted)" }}
                    className="text-[10.5px] uppercase"
                  >
                    {isZh ? "署名记者" : "BYLINE"}
                  </div>
                  <div className="mt-0.5 font-semibold">
                    {isZh ? activeStory.reporter.zh : activeStory.reporter.en}
                  </div>
                </div>
                <div>
                  <div
                    style={{ color: "var(--nyt-ink-muted)" }}
                    className="text-[10.5px] uppercase"
                  >
                    {isZh ? "版位与篇幅" : "SLOT & LENGTH"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--nyt-font-mono)" }}
                    className="nyt-tabular mt-0.5 font-semibold"
                  >
                    {activeStory.slot} · {activeStory.words}w
                  </div>
                </div>
              </div>

              <div>
                <div
                  style={{ color: "var(--nyt-primary-ink)" }}
                  className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] uppercase"
                >
                  <NytIcon icon={FileText} size="xs" />
                  <span>{isZh ? "值班编辑批注" : "DESK EDITOR NOTE"}</span>
                </div>
                <p
                  style={{ color: "var(--nyt-ink-secondary)" }}
                  className="mt-1.5 text-[13px] leading-relaxed"
                >
                  {isZh ? activeStory.editorNote.zh : activeStory.editorNote.en}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <NytButton
                  variant={activeStory.status === "locked" ? "default" : "primary"}
                  size="sm"
                  leftIcon={
                    <NytIcon
                      icon={activeStory.status === "locked" ? Unlock : CheckCircle2}
                      size="xs"
                    />
                  }
                  onClick={() => toggleLock(activeStory.id)}
                >
                  {activeStory.status === "locked"
                    ? isZh
                      ? "解锁重新审校"
                      : "Reopen Copy Edit"
                    : isZh
                      ? "批准并锁定印刷版"
                      : "Approve & Lock Print"}
                </NytButton>
              </div>
            </div>

            <NytAlert tone="slate" title={isZh ? "纸电双版同步校对" : "Print & Digital Sync"}>
              {isZh
                ? "任何在台账中锁定的头版稿件将自动同步至纸媒拼版与数字端首页导语。"
                : "Stories locked here sync headlines automatically between print pagination and digital A1."}
            </NytAlert>
          </aside>
        </div>

        <NytDoubleRule />

        <footer
          style={{ color: "var(--nyt-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
        >
          <span className="flex items-center gap-1.5">
            <NytIcon icon={Radio} size="xs" />
            {isZh
              ? "大都会纪事报 · 24 小时发稿调度台"
              : "Metropolitan Chronicle · 24-Hour Copy Desk"}
          </span>
          <span style={{ fontFamily: "var(--nyt-font-mono)" }} className="nyt-tabular">
            SHOWING {filtered.length}/{stories.length} STORIES
          </span>
        </footer>
      </div>
    </div>
  );
}
